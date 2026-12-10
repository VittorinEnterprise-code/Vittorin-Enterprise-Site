import type { ReactNode } from "react";

export const metadata = { title: "Vittorin Atelier", robots: { index: false, follow: false, noarchive: true }, referrer: "no-referrer" as const };
export default function ShortAtelierLayout({ children }: { children: ReactNode }) { return children; }
