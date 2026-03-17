import { Toaster } from 'react-hot-toast';
import "./globals.css";
import Navbar from '@/components/Navbar';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
    <Toaster />

        {children}
      </body>
    </html>
  );
}
