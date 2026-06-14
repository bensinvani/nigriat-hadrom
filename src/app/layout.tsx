import type { Metadata, Viewport } from "next";
import { Bellefair, Assistant } from "next/font/google";
import "./globals.css";
import { SmoothScrolling } from "@/components/providers/smooth-scrolling";

// Bellefair ships a single 400 weight — font-synthesis is disabled in globals
// so bold utilities fall back to the true cut instead of ugly faux-bold
const bellefair = Bellefair({
  variable: "--font-display-face",
  subsets: ["hebrew", "latin"],
  weight: "400",
});

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "נגריית הדרום — דוד בוקובזה | נגרות בעבודת יד, דור שלישי",
  description:
    "90 שנה של נגרות אומן: מטבחים, ארונות וחדרי שינה בהתאמה אישית מלאה. מהשרטוט על הנייר ועד המוצר המוגמר — מהצפון ועד אילת.",
};

export const viewport: Viewport = {
  themeColor: "#F7F4EF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${bellefair.variable} ${assistant.variable} antialiased`}
    >
      <body className="bg-bone text-ink font-body overflow-x-clip">
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
