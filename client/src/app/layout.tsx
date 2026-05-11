import "./globals.css";

export const metadata = {
  title: "Cloudalign Lesotho",
  description:
    "Sustainable, Secure Uptime for You and Your Business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}