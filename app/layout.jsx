import "./globals.css";

// export const metadata = {
//   title: "Tsecond",
//   description: "Accelerating Edge Intelligence with Secure Data Solutions.",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
