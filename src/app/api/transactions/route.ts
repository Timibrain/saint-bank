import { NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: Request) {
    const session = await auth();

    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        // First, find all bank accounts belonging to the user
        const userAccounts = await prisma.account.findMany({
            where: { userId: session.user.id },
            select: { id: true }, // We only need the IDs
        });

        const accountIds = userAccounts.map(account => account.id);

        // Then, find all transactions where the accountId is one of the user's accounts
        const transactions = await prisma.transaction.findMany({
            where: {
                accountId: {
                    in: accountIds,
                },
            },
            orderBy: {
                createdAt: 'desc', // Show most recent transactions first
            },
        });

        return NextResponse.json({ transactions });
    } catch (error) {
        console.error("Failed to fetch transactions:", error);
        return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 });
    }
}