export default function Section({ title, intro, tone = '', children }) {
  return (
    <section className={`py-16 ${tone}`}>
      <div className="mx-auto max-w-6xl px-4">
        {title && <h2 className="text-2xl sm:text-3xl">{title}</h2>}
        {intro && <p className="mt-2 max-w-2xl">{intro}</p>}
        <div className={title ? 'mt-8' : ''}>{children}</div>
      </div>
    </section>
  );
}
