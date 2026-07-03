export function LegalPage({
  title,
  updatedAt,
  sections,
}: {
  title: string;
  updatedAt: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <div className="container-kira max-w-3xl py-14 lg:py-20">
      <h1 className="font-heading text-3xl font-medium sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Última atualização: {updatedAt}
      </p>

      <div className="mt-10 flex flex-col gap-9">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="mb-3 font-heading text-xl">{section.heading}</h2>
            <div className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
