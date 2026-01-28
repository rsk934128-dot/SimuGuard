
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
} from '@/components/ui/sidebar';
import {
  Shield,
  LayoutGrid,
  Home,
  ChevronDown,
  Store,
  FileText,
  Award,
  CreditCard,
  Briefcase,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function AppSidebar() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Shield className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold tracking-tight">
              SimuGuard
            </h2>
            <p className="text-xs text-muted-foreground">
              v1.0.0
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/'}>
                <Link href="/">
                  <Home />
                  <span>Home / হোম</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/dashboard'}>
                 <Link href="/dashboard">
                  <LayoutGrid />
                  <span>Dashboard / ড্যাশবোর্ড</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/marketplace')}>
                 <Link href="/dashboard/marketplace">
                  <Store />
                  <span>Marketplace / মার্কেটপ্লেস</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/billing')}>
                 <Link href="/dashboard/billing">
                  <CreditCard />
                  <span>Billing / বিলিং</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/audit')}>
                 <Link href="/dashboard/audit">
                  <FileText />
                  <span>Audit Trail / অডিট ট্রেল</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/certification')}>
                 <Link href="/dashboard/certification">
                  <Award />
                  <span>Certification / সার্টিফিকেশন</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/services')}>
                 <Link href="/dashboard/services">
                  <Briefcase />
                  <span>Services / পরিষেবা</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex w-full items-center justify-between rounded-lg p-2 hover:bg-sidebar-accent">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {userAvatar && (
                 <Image
                    src={userAvatar.imageUrl}
                    alt={userAvatar.description}
                    width={40}
                    height={40}
                    data-ai-hint={userAvatar.imageHint}
                  />
              )}
              <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Sheikh / শেখ</span>
              <span className="text-xs text-muted-foreground">
                Auditor / অডিটর
              </span>
            </div>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </SidebarFooter>
    </>
  );
}
