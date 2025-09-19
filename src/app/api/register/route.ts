import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json();

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return NextResponse.json({ error: "User with this email already exists." }, { status: 400 });
        }

        // Hash the password before saving it
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });

        // Create a default "Checking" account for the new user
        await prisma.account.create({
            data: {
                userId: newUser.id,
                type: "Checking",
                balance: 0, // Start with a zero balance
            }
        });

        return NextResponse.json({ user: newUser });
    } catch (error) {
        console.error("Registration failed:", error);
        return NextResponse.json({ error: "Failed to register user." }, { status: 500 });
    }
}