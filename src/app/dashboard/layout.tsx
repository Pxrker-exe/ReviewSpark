import Link from "next/link";
import { 
  LayoutDashboard, 
  Link as LinkIcon, 
  MessageSquareText, 
  Bell, 
  Settings, 
  Star,
  LogOut,
  ChevronRight
} from "lucide-react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Review Links", icon: LinkIcon, href: "/dashboard/links" },
  { name: "Feedback", icon: MessageSquareText, href: "/dashboard/feedback" },
  { name: "Reminders", icon: Bell, href: "/dashboard/reminders" },
  { name: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar className="border-r">
        <SidebarHeader className="h-20 flex items-center px-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded-md">
              <Star className="h-5 w-5 text-primary-foreground fill-current" />
            </div>
            <span className="text-lg font-bold">ReviewSpark</span>
          </Link>
        </SidebarHeader>
        <SidebarContent className="px-4">
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton asChild tooltip={item.name} className="h-11">
                      <Link href={item.href} className="flex items-center gap-3">
                        <item.icon className="h-5 w-5" />
                        <span className="font-medium">{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <div className="mt-auto pb-6">
            <SidebarGroup>
              <SidebarGroupContent>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/50 border mb-4">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="https://picsum.photos/seed/user1/100" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-sm font-semibold truncate">Jane's Barber Shop</span>
                    <span className="text-xs text-muted-foreground truncate italic">Pro Plan</span>
                  </div>
                </div>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="h-11 text-destructive hover:text-destructive hover:bg-destructive/10">
                      <LogOut className="h-5 w-5" />
                      <span className="font-medium">Sign Out</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="bg-background flex flex-col">
        <header className="h-20 border-b px-6 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-40">
           <div className="flex items-center gap-4">
             <SidebarTrigger className="md:hidden" />
             <div className="flex items-center gap-2 text-sm text-muted-foreground">
               <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
               <ChevronRight className="h-4 w-4" />
               <span className="text-foreground font-medium">Overview</span>
             </div>
           </div>
           <div className="flex items-center gap-4">
              <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-accent border transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-primary rounded-full border-2 border-background"></span>
              </button>
           </div>
        </header>
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}