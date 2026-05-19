          import type { Metadata } from "next";
import Header from "@/src/layout/Header";
import Footer from "@/src/layout/Footer";

export const metadata: Metadata = {
  title: "Comforty-furnitures",
  description: "Frontend Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <Header />
        <main className="grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}