import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  LayoutDashboard,
  LogOut,
  ScanText,
  Settings,
  User,
  Gamepad2,
  BookCopy
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarInset,
    SidebarProvider,
    SidebarFooter,
    SidebarTrigger
} from '@/components/ui/sidebar';

const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
    { href: '/dashboard/lectures', icon: BookOpen, label: 'مكتبة المحاضرات' },
    { href: '/dashboard/courses', icon: BookCopy, label: 'الدورات التدريبية' },
    { href: '/dashboard/games', icon: Gamepad2, label: 'ألعاب تعليمية' },
    { href: '/dashboard/image-to-text', icon: ScanText, label: 'تحويل الصور لنص' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
        <Sidebar side="right">
            <SidebarHeader>
                <div className="flex items-center gap-2 p-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 text-primary"
                    >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        <path d="M12 11a3 3 0 1 0-3-3"></path>
                    </svg>
                    <span className="text-lg font-bold font-headline text-primary">مركز الفارسية</span>
                </div>
            </SidebarHeader>
            <SidebarContent>
            <SidebarMenu>
                {navItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton asChild>
                            <Link href={item.href}>
                                <item.icon />
                                <span>{item.label}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
            </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <div className="flex flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
                    <SidebarTrigger className="md:hidden" />
                    <div className="w-full flex-1">
                        {/* Can add search bar here if needed */}
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Avatar className="h-9 w-9 cursor-pointer">
                                <AvatarImage src="https://picsum.photos/100/100" alt="@user" />
                                <AvatarFallback>FH</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <User className="ml-2 h-4 w-4" />
                                <span>الملف الشخصي</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Settings className="ml-2 h-4 w-4" />
                                <span>الإعدادات</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href="/">
                                    <LogOut className="ml-2 h-4 w-4" />
                                    <span>تسجيل الخروج</span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </header>
                <main className="flex-1 p-4 sm:p-6 bg-background">
                    {children}
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}