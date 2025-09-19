'use client'; // <-- 1. Convert this to a Client Component

import { useSession } from "next-auth/react";
import { signInAction, signOutAction } from "@/app/actions"; // <-- 2. Import the new actions
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function UserButton() {
    const { data: session, status } = useSession(); // <-- 3. Use the client-side hook

    if (status === "loading") {
        // Show a loading state while session is being fetched
        return <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse"></div>;
    }

    // If the user is not logged in, show a "Sign In" button
    if (!session?.user) {
        return (
            <form action={signInAction}>
                <Button type="submit">Sign In</Button>
            </form>
        );
    }

    // If the user IS logged in, show their avatar and a dropdown menu
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={session.user.image!} alt={session.user.name!} />
                        <AvatarFallback>{session.user.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{session.user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            {session.user.email}
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <form action={signOutAction}>
                        <button type="submit" className="w-full text-left">
                            Sign Out
                        </button>
                    </form>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}