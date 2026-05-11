export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="pt-24 pb-16 lg:pt-36 lg:pb-24 border-b border-line relative overflow-hidden">
      <div className="absolute right-[-15%] top-[-30%] w-[50vw] h-[50vw] rounded-full bg-accent-soft/30 blur-3xl -z-10 anim-drift" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {eyebrow && (
          <p className="text-xs tracking-luxe uppercase text-accent mb-6 anim-fade-in">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-5xl lg:text-7xl font-light leading-[1.0] max-w-4xl anim-fade-up">
          {title}
        </h1>
        {intro && (
          <p
            className="mt-8 max-w-2xl text-lg lg:text-xl text-foreground/80 leading-relaxed anim-fade-up"
            style={{ animationDelay: "150ms" }}
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
