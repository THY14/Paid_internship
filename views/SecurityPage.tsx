import { securityToggles } from "@/data/settings";
import { PasswordField, Toggle } from "@/components/Fields";
import { SectionActions } from "@/components/SectionActions";

export function SecurityPage() {
  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[var(--heading)]">
            Security
          </h2>
          <p className="mt-2 text-[16px] text-[var(--text-muted)]">
            Manage your password and keep your account secure.
          </p>
        </div>
        <SectionActions />
      </div>

      <section className="grid gap-8 border-b border-[var(--border)] py-8 lg:grid-cols-[320px_1fr]">
        <div>
          <h3 className="text-[16px] font-semibold text-[var(--heading)]">
            Update your password
          </h3>
          <p className="mt-2 max-w-[260px] text-[15px] leading-8 text-[var(--text-muted)]">
            Keep your account secure by setting a strong and unique password.
          </p>
        </div>

        <div className="space-y-6">
          <PasswordField label="Current password" value="********" />
          <PasswordField label="New password" value="********" />
          <PasswordField label="Confirm new password" value="********" />
        </div>
      </section>

      <section className="divide-y divide-[var(--border)]">
        {securityToggles.map((item) => (
          <div
            key={item.title}
            className="flex items-start justify-between gap-6 py-6"
          >
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--heading)]">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] text-[var(--text-muted)]">
                {item.description}
              </p>
            </div>
            <Toggle enabled={item.enabled} />
          </div>
        ))}
      </section>

      <div className="mt-8 flex justify-end">
        <SectionActions />
      </div>
    </div>
  );
}
