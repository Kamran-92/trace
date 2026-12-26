import "./globals.css";

export const metadata = {
  title: "trace — Famous codebases, clearly mapped",
  description: "Follow a structured path through real repositories, from your first file to your first pull request.",
};

export default function RootLayout({ children }) {
  // suppressHydrationWarning: browser extensions inject attributes like
  // bis_skin_checked before React loads, causing false hydration errors.
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
