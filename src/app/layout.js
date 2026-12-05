import {
  Passions_Conflict,
  Cormorant_Garamond,
  Tenor_Sans,
  Allura,
} from "next/font/google";
import "./globals.css";
import IntroWrapper from "@/components/IntroWrapper";
import RosePetals from "@/components/RosePetals";
import MusicPlayer from "@/components/MusicPlayer";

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

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-allura",
});

export const metadata = {
  title: "Ayushi & Shikhar Wedding",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`
        ${passionsConflict.variable}
        ${tenorSans.variable}
        ${cormorantGaramond.variable}
        ${allura.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col">
        <IntroWrapper>
          {/* <RosePetals /> */}
          <MusicPlayer src="/intro_audio.mpeg" />
          {children}
        </IntroWrapper>
      </body>
    </html>
  );
}
