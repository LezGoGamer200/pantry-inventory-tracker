import "./globals.css";
import Head from "@/app/head";
import Nav from "@/components/navigation";
import AuthContextProvider from "@/lib/store/auth-context";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head />
      <body className="min-h-full flex flex-col">
        <AuthContextProvider>
          <Nav />
          {children}
        </AuthContextProvider>
      </body>
    </html>
  );
}
