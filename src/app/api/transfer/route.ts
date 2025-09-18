import { NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
    const session = await auth();

    // Ensure the user is authenticated
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ✅ Destructure right after guard
    const { id: userId, name: userName } = session.user;

    const { recipientEmail, amount, description } = await request.json();

    if (!recipientEmail || !amount || amount <= 0) {
        return NextResponse.json({ error: "Invalid transfer details" }, { status: 400 });
    }

    try {
        const result = await prisma.$transaction(async (tx) => {
            // Sender account
            const senderAccount = await tx.account.findFirst({
                where: { userId },
            });

            if (!senderAccount || senderAccount.balance < amount) {
                throw new Error("Insufficient funds.");
            }

            // Recipient user
            const recipient = await tx.user.findUnique({
                where: { email: recipientEmail },
            });

            if (!recipient) {
                throw new Error("Recipient not found.");
            }

            // Prevent sending to self
            if (recipient.id === userId) {
                throw new Error("You cannot send money to yourself.");
            }

            // Recipient account
            const recipientAccount = await tx.account.findFirst({
                where: { userId: recipient.id },
            });

            if (!recipientAccount) {
                throw new Error("Recipient account not found.");
            }

            // Deduct from sender
            await tx.account.update({
                where: { id: senderAccount.id },
                data: { balance: { decrement: amount } },
            });

            // Add to recipient
            await tx.account.update({
                where: { id: recipientAccount.id },
                data: { balance: { increment: amount } },
            });

            // Sender transaction record
            await tx.transaction.create({
                data: {
                    accountId: senderAccount.id,
                    amount: -amount,
                    description: `Transfer to ${recipient.name}: ${description}`,
                },
            });

            // Recipient transaction record
            await tx.transaction.create({
                data: {
                    accountId: recipientAccount.id,
                    amount: amount,
                    description: `Transfer from ${userName}: ${description}`,
                },
            });

            return { success: true, message: "Transfer successful!" };
        });

        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json({ error: (error as Error).message }, { status: 400 });
    }
}
