import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Tax Splitter – Auto-split invoices by tax categories",
  description: "Automatically categorize freelancer invoice line items into tax-deductible business expenses vs taxable income. Save hours at tax time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3aded33c-5856-404e-afb5-f0e8face47fe"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
