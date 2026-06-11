import { Passions_Conflict, Cormorant_Garamond, Tenor_Sans } from "next/font/google";
import "./globals.css";
import IntroWrapper from "@/components/IntroWrapper";


const passionsConflict = Passions_Conflict({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-calligraphy",
});

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-tenor",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
});

export const metadata = {
  title: "Shubham Mehra & Deeksha Khetan Wedding",
};

export default function RootLayout({ children }) {
  
  return (
    <html
      lang="en"
      className={`
        ${passionsConflict.variable}
        ${tenorSans.variable}
        ${cormorantGaramond.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col">
           <IntroWrapper>
        {children}
        </IntroWrapper>
      </body>
    </html>
  );
}