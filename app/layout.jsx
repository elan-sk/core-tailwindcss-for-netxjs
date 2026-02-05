import "./tailwindcss/index.css";
import {fontSans, fontSerif, fontMono} from './fonts'
import { siteMetadata } from "./metadata";

export const metadata = siteMetadata;

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} scroll-bar-decorated`}>
      <body>
        {children}
      </body>
    </html>
  );
}
