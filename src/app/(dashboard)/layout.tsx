import { AppNavigation } from "@/components/layout/AppNavigation";
import { AudioManager } from "@/components/ui/AudioManager";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-base-900 overflow-hidden">
      <AudioManager />
      <AppNavigation />

      {/* Main Content — offset right for sidebar on md+, offset bottom for mobile bottom nav */}
      <main className="flex-1 md:ml-20 lg:ml-64 relative z-0">
        <div className="h-full overflow-y-auto overflow-x-hidden pb-16 md:pb-0">
          {children}
        </div>
      </main>
    </div>
  );
}
