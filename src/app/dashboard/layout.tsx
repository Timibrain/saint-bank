import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <div className="hidden lg:block">
                <DashboardSidebar />
            </div>
            <div className="flex-1 flex flex-col">
                <DashboardHeader />
                <main className="p-4 flex-1 bg-muted/40">
                    {children}
                </main>
            </div>
        </div>
    );
}