import type { Metadata } from "next";
import { Prompt, Roboto, Lora } from "next/font/google";
import { cn } from "@/lib/utils";
import "../globals.css";

const loraHeading = Lora({subsets:['latin'],variable:'--font-heading',preload:false});

const roboto = Roboto({subsets:['latin'],variable:'--font-sans',preload:false});

export const promptFont = Prompt({
  weight: ['400', '500', '700'],
  subsets: ['thai', 'latin'],
  display: 'swap'
});


export const metadata: Metadata = {
  title: "ระบบ ล็อกอิน",
  description: "เรียนรู้การเขียน Nex.tjs",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={cn(promptFont.className, "font-sans", roboto.variable, loraHeading.variable)}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
