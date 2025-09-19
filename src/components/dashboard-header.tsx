'use-client';
import { UserButton } from "@/components/UserButton";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { DashboardSidebar } from "./dashboard-sidebar";

export function DashboardHeader() {
    return (
        <header className="p-4 flex justify-between items-center lg:justify-end border-b bg-background h-16">
            {/* Mobile Menu */}
            <div className="lg:hidden">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Menu className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0">
                        {/* --- ADD THESE TWO LINES FOR ACCESSIBILITY --- */}
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                        <SheetDescription className="sr-only">Main navigation menu</SheetDescription>

                        <DashboardSidebar />
                    </SheetContent>
                </Sheet>
            </div>
            <UserButton />
        </header>
    );
}