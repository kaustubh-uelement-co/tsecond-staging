import "./globals.css";
import { Suspense } from "react";

import NavbarV2 from "@components/global/NavbarV2";
import Footer from "@components/Footer/Footer";
import ScrollToTop from "@components/global/ScrollToTop";

// export const metadata = {
//   title: "Tsecond",
//   description: "Accelerating Edge Intelligence with Secure Data Solutions.",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body>
        <Suspense fallback={<div style={{height: '64px'}}></div>}>
          <NavbarV2 />
        </Suspense>
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <main style={{ paddingTop: 'var(--navbar-height)' }}>
          {children}
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
