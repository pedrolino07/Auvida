import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSettings } from "@/services/settings";
export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (<><Header /><main>{children}</main><Footer settings={settings} /></>);
}
