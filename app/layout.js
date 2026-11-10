import "./globals.css";
import Head from "@/app/head";
import Nav from "@/components/navigation";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head />
      <body className="min-h-full flex flex-col">
        <Nav />
        {children}
      </body>
    </html>
  );
}
