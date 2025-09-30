import "./globals.css";

export const metadata = {
  title: "Ali Ahmad Business Store",
  description: "Modern business store front page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
