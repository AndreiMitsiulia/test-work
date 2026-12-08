import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-semibold tracking-tight">Тестовый сайт</h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Это учебный прогон: от пустой папки до страницы, которую можно открыть
        по ссылке.
      </p>
      <Link
        href="/kak-eto-ustroeno"
        className="w-fit rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
      >
        Как это устроено
      </Link>
    </div>
  );
}
