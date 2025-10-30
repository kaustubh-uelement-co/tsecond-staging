import "./globals.css";

// import NavbarV2 from "../components/global/NavbarV2";

// export const metadata = {
//   title: "Tsecond",
//   description: "Accelerating Edge Intelligence with Secure Data Solutions.",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body>
        {/* <NavbarV2 /> */}
        {children}
      </body>
    </html>
  );
}
