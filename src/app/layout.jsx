import { Doto, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Inter carries body text, JetBrains Mono carries the terminal and UI labels,
// and Doto is the dot-matrix display voice.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-face",
  display: "swap",
});

const doto = Doto({
  subsets: ["latin"],
  variable: "--font-doto",
  display: "swap",
});

const description =
  "Eduardo Enrique Fabisiak, backend-focused Software Engineer. Node.js, TypeScript, PostgreSQL, Redis, AWS and Docker. Remote work from Brazil.";

export const metadata = {
  metadataBase: new URL("https://fabisiak.dev"),
  title: {
    default: "Eduardo Enrique Fabisiak",
    template: "%s · fabisiak.dev",
  },
  description,
  openGraph: {
    type: "website",
    url: "https://fabisiak.dev",
    siteName: "fabisiak.dev",
    title: "Eduardo Enrique Fabisiak",
    description,
    images: [{ url: "https://github.com/fabisiakeduardo.png", width: 460, height: 460 }],
  },
  twitter: {
    card: "summary",
    creator: "@fabisiakeduardo",
    title: "Eduardo Enrique Fabisiak",
    description,
  },
  alternates: { canonical: "https://fabisiak.dev" },
  authors: [{ name: "Eduardo Fabisiak" }],
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} ${doto.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Marks that JS is running so CSS-only entrance states (see globals.css) can kick in. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }} />
        {children}
        {/* Lights .dia headlines and .reveal / .reveal-line elements on scroll,
            and re-binds whenever the language toggle re-renders. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.classList.contains("dia")?"viu":"is-in");o.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});window.__beam=()=>document.querySelectorAll(".dia:not(.viu),.reveal:not(.is-in),.reveal-line:not(.is-in)").forEach(e=>o.observe(e));document.addEventListener("DOMContentLoaded",()=>window.__beam());window.__beam()})();`,
          }}
        />
      </body>
    </html>
  );
}
