export default function PageHeader({ label, title }) {
  return (
    <section>
      <div className="mx-auto max-w-[900px] px-6 lg:px-10 pt-14 pb-6 lg:pt-20 lg:pb-8">
        <div className="font-mono text-xs tracking-widest text-accent mb-3">
          {label}
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl leading-[0.9] tracking-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}