import { auth } from "@/app/api/auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const prisma = new PrismaClient();

// Server-side function to get the transactions
async function getTransactions() {
    const session = await auth();
    if (!session?.user?.id) {
        return [];
    }
    const userAccounts = await prisma.account.findMany({
        where: { userId: session.user.id },
        select: { id: true },
    });
    const accountIds = userAccounts.map(account => account.id);
    const transactions = await prisma.transaction.findMany({
        where: { accountId: { in: accountIds } },
        orderBy: { createdAt: 'desc' },
    });
    return transactions;
}

// This is a Server Component
export default async function TransactionsPage() {
    const transactions = await getTransactions();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Transaction History</h1>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((tx) => (
                        <TableRow key={tx.id}>
                            <TableCell>{new Date(tx.createdAt).toLocaleDateString()}</TableCell>
                            <TableCell>{tx.description}</TableCell>
                            <TableCell className={`text-right font-medium ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}