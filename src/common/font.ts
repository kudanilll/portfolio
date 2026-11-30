import { Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";

const layGrotesk = localFont({
  src: "./fonts/laygrotesk-regular.otf",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

export { bebasNeue, layGrotesk };
