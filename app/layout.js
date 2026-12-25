import "./globals.css"; import Header from "@/components/Header";
export const metadata={ title:"trace — Famous codebases, clearly mapped", description:"Follow a structured path through real repositories." };
export default function RootLayout({children}){ return <html lang="en"><body><Header/><main>{children}</main></body></html>; }
