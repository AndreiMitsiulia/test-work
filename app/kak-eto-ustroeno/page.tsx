import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Как это устроено",
};

const steps = [
  "Документы: требования, инструменты, локальный запуск и публикация.",
  "Каркас Next.js: App Router, TypeScript и Tailwind.",
  "Страницы: главная, эта страница, общая шапка и подвал.",
  "Локальный браузер: сайт на этом компьютере и сборка перед выкладкой.",
  "Коммит: исходники в Git, без секретов и без .env.",
  "GitHub: публичный репозиторий и ветка main.",
  "Vercel: сборка проекта и адрес в интернете.",
  "Публичная ссылка: обе страницы открываются без входа.",
];

export default function HowItWorks() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-semibold tracking-tight">
        Как это устроено
      </h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Путь от пустой папки до сайта, который открывается у всех.
      </p>
      <ol className="flex list-decimal flex-col gap-3 pl-5 leading-7">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
