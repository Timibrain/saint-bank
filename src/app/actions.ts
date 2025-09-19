'use server';

import { signIn, signOut } from "@/app/api/auth/[...nextauth]/route";

export async function signInAction() {
    await signIn();
}

export async function signOutAction() {
    await signOut();
}