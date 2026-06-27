import { Passions_Conflict, Cormorant_Garamond, Tenor_Sans } from "next/font/google";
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

export const metadata = {
  title: "Riya & Rahul Wedding",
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
            <RosePetals />
            <MusicPlayer src="/audio/intro_audio.mp3" />
        {children}
        </IntroWrapper>
      </body>
    </html>
  );
}