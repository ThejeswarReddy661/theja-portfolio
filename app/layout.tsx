import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: {
    default: "Thejeswar Reddy Mallu | Data Engineer",
    template: "%s | Thejeswar Reddy Mallu",
  },

  description:
    "Portfolio of Thejeswar Reddy Mallu, a data engineer experienced in enterprise databases, cloud platforms, ETL and ELT pipelines, data warehousing, analytics, and scalable data systems.",

  keywords: [
    "Thejeswar Reddy Mallu",
    "Data Engineer",
    "Database Engineer",
    "Data Engineering",
    "ETL",
    "ELT",
    "Data Warehousing",
    "Snowflake",
    "Oracle",
    "SQL Server",
    "PostgreSQL",
    "Python",
    "SQL",
    "AWS",
    "Amazon S3",
    "Microsoft Azure",
    "Power BI",
    "SAS",
    "PySpark",
  ],

  authors: [
    {
      name: "Thejeswar Reddy Mallu",
    },
  ],

  creator: "Thejeswar Reddy Mallu",

  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Thejeswar Reddy Mallu | Data Engineer",
    description:
      "Data engineering portfolio featuring enterprise database systems, cloud platforms, ETL and ELT pipelines, data warehousing, analytics, and end-to-end engineering projects.",
    siteName: "Thejeswar Reddy Mallu",
  },

  twitter: {
    card: "summary",
    title: "Thejeswar Reddy Mallu | Data Engineer",
    description:
      "Data engineering portfolio featuring enterprise databases, cloud platforms, data pipelines, warehousing, analytics, and engineering projects.",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}