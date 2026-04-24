export function SettingsSectionRow({
  title,
  description,
  content,
}: {
  title: string;
  description?: string;
  content: React.ReactNode;
}) {
  return (
    <section className="grid gap-8 py-8 lg:grid-cols-[320px_1fr]">
      <div>
        <h3 className="text-[16px] font-semibold text-[var(--heading)]">
          {title}
        </h3>
        {description ? (
          <p className="mt-2 max-w-[260px] text-[15px] leading-8 text-[var(--text-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <div>{content}</div>
    </section>
  );
}
