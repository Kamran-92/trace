import "./globals.css";
import { AuthProvider } from "@/components/Auth";
import { IMG } from "@/lib/images";

export const metadata = {
  icons: { icon: IMG["trace-logo"] },
  title: "GitHub Learning Hub — Build. Learn. Grow.",
  description: "Discover trending repositories, follow learning paths, and explore your developer roadmap — all in one place.",
};

export default function RootLayout({ children }) {
  // suppressHydrationWarning: browser extensions inject attributes like
  // bis_skin_checked before React loads, causing false hydration errors.
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning><AuthProvider>{children}</AuthProvider></body>
    </html>
  );
}
