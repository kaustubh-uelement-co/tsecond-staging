import "./globals.css";

import NavbarV2 from "@components/global/NavbarV2";
import Footer from "@components/Footer/Footer"
import ScrollToTop from "@components/global/ScrollToTop";

// export const metadata = {
//   title: "Tsecond",
//   description: "Accelerating Edge Intelligence with Secure Data Solutions.",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body>
        <NavbarV2 />
        <ScrollToTop />
        {children}
        <Footer />
      </body>
    </html>
  );
}
