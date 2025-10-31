import "./globals.css";

export const metadata = {
  title: "Home",
  description: "Calgary Properties is a leading real estate developer in Dubai, UAE offering a diverse portfolio of residential properties. Located in prime areas across the city",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}