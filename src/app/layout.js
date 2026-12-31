import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata= {
  metadataBase: new URL("https://nipunnwedsmuskaan.invitearc.com/"),

  openGraph: {
    title: "Nipunn & Muskaan wedding",
    description: "Join as they begin their forever. 10 & 11 Feb 2027",
    url: "https://nipunnwedsmuskaan.invitearc.com/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Neerja & Sagar",
      }, 
    ],
    type: "website",
  },


  twitter: {
    card: "summary_large_image",
    title: "Nipunn & Muskaan wedding",
    description: "Join as they begin their forever. 10 & 11 Feb 2027",
    images: ["/og.jpg"],
  },

 other: {
    "og:image:secure_url": "https://nipunnwedsmuskaan.invitearc.com/og.jpg",
    "og:image:type": "image/jpg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};


export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        {children}
      </body>
    </html>
  );
}
