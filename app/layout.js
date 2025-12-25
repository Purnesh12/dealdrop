import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata = {
  title: "Deal Drop",
  description: "An intelligent price tracking app for savvy shoppers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
