'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { LayoutDashboard, ArrowLeftRight, Settings, Banknote, ChevronLeft, ChevronRight } from 'lucide-react';
import { UserButton } from './UserButton';

const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard/transactions', icon: ArrowLeftRight, label: 'Transactions' },
    { href: '/dashboard/transfer', icon: Banknote, label: 'Transfer' },
    { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export function DashboardSidebar() {
    const [isExpanded, setIsExpanded] = useState(true);
    const pathname = usePathname();

    return (
        <aside className={`h-screen border-r bg-background transition-all duration-300 ${isExpanded ? 'w-64' : 'w-20'}`}>
            <TooltipProvider delayDuration={0}>
                <div className="flex h-full flex-col">
                    <div className="p-4 border-b flex items-center justify-between">
                        {isExpanded && <Link href="/dashboard" className="font-bold text-lg">Saint Bank</Link>}
                        <Button variant="ghost" size="icon" onClick={() => setIsExpanded(!isExpanded)}>
                            {isExpanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                    </div>
                    <nav className="flex-1 p-2">
                        {navItems.map((item) => (
                            <Tooltip key={item.label}>
                                <TooltipTrigger asChild>
                                    <Link href={item.href}>
                                        <Button
                                            variant={pathname === item.href ? 'secondary' : 'ghost'}
                                            className="w-full justify-start gap-3"
                                        >
                                            <item.icon className="h-5 w-5" />
                                            {isExpanded && <span>{item.label}</span>}
                                        </Button>
                                    </Link>
                                </TooltipTrigger>
                                {!isExpanded && <TooltipContent side="right">{item.label}</TooltipContent>}
                            </Tooltip>
                        ))}
                    </nav>
                    <div className={`p-4 border-t ${isExpanded ? 'flex items-center gap-3' : 'flex justify-center'}`}>
                        <UserButton />
                        {isExpanded && <span className="text-sm font-medium">Profile</span>}
                    </div>
                </div>
            </TooltipProvider>
        </aside>
    );
}