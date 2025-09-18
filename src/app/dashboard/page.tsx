import { auth } from "@/app/api/auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const prisma = new PrismaClient();

// This is a server-side function to fetch data
async function getAccounts() {
    const session = await auth();
    if (!session?.user?.id) {
        return [];
    }
    const accounts = await prisma.account.findMany({
        where: { userId: session.user.id },
    });
    return accounts;
}

// This is a Server Component
export default async function DashboardPage() {
    const accounts = await getAccounts();

    const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Balance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">
                            ${totalBalance.toLocaleString()}
                        </p>
                    </CardContent>
                </Card>

                {accounts.map((account) => (
                    <Card key={account.id}>
                        <CardHeader>
                            <CardTitle>{account.type}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">
                                ${account.balance.toLocaleString()}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}