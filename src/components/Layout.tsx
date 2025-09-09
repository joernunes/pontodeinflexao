import { ReactNode } from "react";
import { BottomNavigation } from "./ui/bottom-navigation";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <main className="pb-20 max-w-md mx-auto">
        {children}
      </main>
      <BottomNavigation />
    </div>
  );
}