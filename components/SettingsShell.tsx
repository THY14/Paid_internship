import { SettingsTabs } from "@/components/SettingsTabs";

export function SettingsShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="pb-20">
      <section className="bg-[#fbfbfc]">
        <div className="mx-auto max-w-[1320px] px-6 py-10 lg:px-10">
          <h1 className="text-[46px] font-semibold tracking-[-0.03em] text-[var(--heading)]">
            Account &amp; Settings
          </h1>
          <p className="mt-3 text-[18px] text-[var(--text-muted)]">
            Manage your personal information, applications, and saved
            internships.
          </p>

          <SettingsTabs />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
          {children}
        </div>
      </section>
    </main>
  );
}
