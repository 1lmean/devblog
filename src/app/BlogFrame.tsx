import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Hahmlet, Instrument_Serif } from "next/font/google";
import styles from "./home.module.css";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  adjustFontFallback: false,
});

const hahmlet = Hahmlet({
  weight: "400",
  variable: "--font-hahmlet",
  preload: false,
  adjustFontFallback: false,
});

export function BlogFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.home} ${instrument.variable} ${hahmlet.variable}`}>
      <header>
        <Link className={styles.mark} href="/">
          1lmean/
        </Link>
        <nav className={styles.menu} aria-label="주 메뉴">
          <Link href="/posts">BLOG</Link>
          <Link href="/projects">PROJECTS</Link>
          <Link href="/about">ABOUT</Link>
          <a href="/rss.xml">RSS</a>
        </nav>
      </header>
      {children}
      <footer>
        <span>
          ©{new Date().getFullYear()} 1lmean ·{" "}
          <a href="https://github.com/1lmean">GitHub</a> ·{" "}
          <a href="/rss.xml">RSS</a>
        </span>
        <ThemeToggle />
      </footer>
    </div>
  );
}
