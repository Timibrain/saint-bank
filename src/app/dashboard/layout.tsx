import { UserButton } from "@/components/UserButton";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-gray-100 p-4">
                <h2 className="font-bold text-lg mb-4">Saint Bank</h2>
                <nav>
                    <ul>
                        <li>Dashboard</li>
                        <li>Transactions</li>
                        <li>Transfer</li>
                    </ul>
                </nav>
            </aside>
            <div className="flex-1 flex flex-col">
                <header className="p-4 flex justify-end border-b">
                    <UserButton />
                </header>
                <main className="p-4">
                    {children}
                </main>
            </div>
        </div>
    );
}