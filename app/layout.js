import "./globals.css";

export const metadata = {
  title: "SimpleList Landing",
  description: "Landing Page Recreation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#f5f5f5] text-gray-900">
        {children}
      </body>
    </html>
  );
}
