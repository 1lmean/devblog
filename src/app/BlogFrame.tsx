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
  weight: ["400", "500"],
  variable: "--font-hahmlet",
  preload: false,
  adjustFontFallback: false,
});

type Props = {
  children: React.ReactNode;
  /** home: 여백에 띄운 로고와 세로 메뉴, article: 가로 헤더와 아래 선 */
  variant?: "home" | "article";
};

export function BlogFrame({ children, variant = "home" }: Props) {
  const isArticle = variant === "article";
  return (
    <div
      className={`${styles.home} ${isArticle ? styles.paper : ""} ${instrument.variable} ${hahmlet.variable}`}
    >
      <header>
        <Link className={styles.mark} href="/">
          1lmean/
        </Link>
        <nav className={styles.menu} aria-label="주 메뉴">
          <Link href="/posts">Blog</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <a href="/rss.xml">RSS</a>
        </nav>
      </header>
      {children}
      <footer>
        {isArticle ? (
          <Link href="/posts">← Blog</Link>
        ) : (
          <span>
            ©{new Date().getFullYear()} 1lmean ·{" "}
            <a href="https://github.com/1lmean">GitHub</a> ·{" "}
            <a href="/rss.xml">RSS</a>
          </span>
        )}
        <ThemeToggle />
        {isArticle ? <a href="#">↑ Top</a> : null}
      </footer>
    </div>
  );
}
