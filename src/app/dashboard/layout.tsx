'use client';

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
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
    { href: '/dashboard/lectures', icon: BookOpen, label: 'المحاضرات' },
    { href: '/dashboard/games', icon: Gamepad2, label: 'ألعاب تعليمية' },
    { href: '/dashboard/image-to-text', icon: ScanText, label: 'تحويل الصور لنص' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, userData, loading } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await auth.signOut();
        router.push('/login');
    };

    React.useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);
    
    React.useEffect(() => {
        if (!loading && user && !userData?.year) {
            // Allow access to settings page to complete profile
            if (typeof window !== 'undefined' && window.location.pathname !== '/dashboard/settings') {
                router.push('/dashboard/settings');
            }
        }
    }, [user, userData, loading, router]);


    if (loading || !user) {
      // The loading state is now handled by the AuthProvider's skeleton loader.
      // This return can be a fallback or null.
      return null;
    }
    
    // If user data is still loading but auth is resolved, or if user is being redirected to settings
    if (!userData || !userData.year) {
         // Render children if on settings page, otherwise show a loader
        if (typeof window !== 'undefined' && window.location.pathname === '/dashboard/settings') {
             return (
              <div className="flex flex-col h-screen">
                  <header className="flex h-14 items-center justify-end gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 shrink-0">
                      {/* Simplified header for settings page */}
                       <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Avatar className="h-9 w-9 cursor-pointer">
                                <AvatarImage src={user?.photoURL ?? undefined} alt={user?.displayName ?? "User"} />
                                <AvatarFallback>{user?.displayName?.charAt(0) ?? 'U'}</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                           <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                                <LogOut className="ml-2 h-4 w-4" />
                                <span>تسجيل الخروج</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                  </header>
                  <main className="flex-1 p-4 sm:p-6 bg-background overflow-y-auto">
                      {children}
                  </main>
              </div>
            );
        }
        // This loader will show briefly while redirecting
        return <div className="flex items-center justify-center min-h-screen">جاري توجيهك للإعدادات...</div>;
    }


  return (
    <SidebarProvider>
        <Sidebar side="right">
            <SidebarHeader>
                <Link href="/dashboard" className="flex items-center gap-2 p-2">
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
                </Link>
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
            <div className="flex flex-col h-screen">
                <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 shrink-0">
                    <SidebarTrigger className="md:hidden" />
                    <div className="w-full flex-1">
                        {/* Can add search bar here if needed */}
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Avatar className="h-9 w-9 cursor-pointer">
                                <AvatarImage src={user?.photoURL ?? undefined} alt={user?.displayName ?? "User"} />
                                <AvatarFallback>{user?.displayName?.charAt(0) ?? 'U'}</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>{user?.displayName ?? "حسابي"}</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                               <Link href="/dashboard/settings" className="flex items-center w-full cursor-pointer">
                                <Settings className="ml-2 h-4 w-4" />
                                <span>الإعدادات</span>
                               </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                                <LogOut className="ml-2 h-4 w-4" />
                                <span>تسجيل الخروج</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </header>
                <main className="flex-1 p-4 sm:p-6 bg-background overflow-y-auto">
                    {children}
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
