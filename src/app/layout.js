import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Pengbo Intelligence Lab | AI Geospatial Intelligence & Disaster Resilience",
  description:
    "Pengbo Intelligence Lab builds AI-powered geospatial intelligence systems for disaster prediction, early warning, and risk management.",
    metadataBase: new URL("https://pbintelligences.com"),
    alternates: {
    canonical: "/",
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#465362] text-white font-sans">
        {children}
      </body>
    </html>
  );
}