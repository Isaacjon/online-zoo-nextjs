import { DonateModalProvider } from "./DonateModalsRoot";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <DonateModalProvider>
      <SiteHeader />
      {children}
      <SiteFooter />
    </DonateModalProvider>
  );
}
