import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="bg-sky-50 py-16 md:py-24 border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
          {title}
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}
