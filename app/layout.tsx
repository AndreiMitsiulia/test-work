import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: {
    default: "Тестовый сайт",
    template: "%s — Тестовый сайт",
  },
  description:
    "Учебный сайт: от пустой папки до страницы, которую можно открыть по ссылке.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight">
              Тестовый сайт
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/" className="hover:underline">
                Главная
              </Link>
              <Link href="/kak-eto-ustroeno" className="hover:underline">
                Как это устроено
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto w-full max-w-3xl px-6 py-4 text-sm text-zinc-500">
            Учебный прогон: документы, Next.js, GitHub и Vercel.
          </div>
        </footer>
      </body>
    </html>
  );
}
