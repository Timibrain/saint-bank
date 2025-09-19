import { UserButton } from "@/components/UserButton";
import Link from "next/link";

export function Header() {
    return (
        <header className="p-4 flex justify-between items-center bg-white border-b shadow-sm">
            {/* --- ADDED: The logo/brand name link --- */}
            <Link href="/" className="font-bold text-xl text-gray-800">
                Saint Bank
            </Link>

            {/* The UserButton is on the right side */}
            <UserButton />
        </header>
    );
}