import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChengetAi Digital | Websites & AI Automation in Zimbabwe",
  description:
    "Practical websites, AI assistants and business automation for Zimbabwean businesses. Get online, respond faster and work smarter.",
  metadataBase: new URL("https://chengetai.co.zw"),
  openGraph: {
    title: "ChengetAi Digital",
    description: "Websites and practical AI automation for Zimbabwean businesses.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
