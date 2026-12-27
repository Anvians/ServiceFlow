export default function PageHeader({ title, intro }) {
  return (
    <header className="border-b border-slate-200 bg-brand-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl">{intro}</p>}
      </div>
    </header>
  );
}
