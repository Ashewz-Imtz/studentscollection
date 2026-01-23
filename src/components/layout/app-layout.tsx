import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { MainNav } from './main-nav';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="bg-sidebar">
        <MainNav />
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
