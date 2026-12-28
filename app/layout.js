import "./globals.css";
import { AuthProvider } from "@/components/Auth";
import { IMG } from "@/lib/images";

export const metadata = {
  title: {
    default: "Trace — Developer Roadmaps & AI Skills",
    template: "%s | Trace",
  },
  description: "Discover developer roadmaps, trending open-source repositories, and AI skills.",
  icons: {
    icon: IMG["trace-favicon"],
    apple: IMG["trace-apple-icon"],
  },
};

export const viewport = {
  themeColor: "#0B0D14",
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
