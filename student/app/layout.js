import "./globals.css";
import Link from "next/link";
import AuthNav from "./AuthNav";
export const metadata = { title: "eTech" };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" />
      </head>
      <body><header className="top"><Link href="/">eTech</Link><AuthNav /></header><main>{children}</main></body>
    </html>
  );
}
