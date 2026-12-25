import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "trace — Famous codebases, clearly mapped",
  description: "Follow a structured path through real repositories.",
};

export default function RootLayout({ children }) {
  // suppressHydrationWarning: browser extensions (e.g. antivirus) inject
  // attributes like bis_skin_checked into the page before React loads,
  // which otherwise triggers a false hydration mismatch error.
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
