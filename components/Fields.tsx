import { ChevronDownIcon, EyeIcon, EyeOffIcon } from "@/components/Icons";

export function Field({
  label,
  value,
  placeholder,
  multiline = false,
  trailing,
}: {
  label: string;
  value?: string;
  placeholder?: string;
  multiline?: boolean;
  trailing?: React.ReactNode;
}) {
  const classes =
    "mt-3 w-full rounded-[10px] border border-[var(--border-strong)] bg-white px-4 py-3 text-[16px] text-[var(--heading)] shadow-[0_1px_2px_rgba(16,24,40,0.03)]";

  return (
    <label className="block">
      <span className="text-[15px] font-semibold text-[#454d5b]">{label}</span>
      <div className="relative">
        {multiline ? (
          <textarea
            className={`${classes} min-h-[188px] resize-none pr-12`}
            defaultValue={value}
            placeholder={placeholder}
          />
        ) : (
          <input
            className={`${classes} pr-12`}
            defaultValue={value}
            placeholder={placeholder}
          />
        )}
        {trailing ? (
          <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#9aa1ad]">
            {trailing}
          </div>
        ) : null}
      </div>
    </label>
  );
}

export function PasswordField({
  label,
  value,
  placeholder,
  showOff = false,
}: {
  label: string;
  value?: string;
  placeholder?: string;
  showOff?: boolean;
}) {
  return (
    <Field
      label={label}
      value={value}
      placeholder={placeholder}
      trailing={
        showOff ? (
          <EyeOffIcon className="h-5 w-5" />
        ) : (
          <EyeIcon className="h-5 w-5" />
        )
      }
    />
  );
}

export function SelectField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Field
      label={label}
      value={value}
      trailing={<ChevronDownIcon className="h-5 w-5" />}
    />
  );
}

export function Toggle({ enabled = false }: { enabled?: boolean }) {
  return (
    <button
      type="button"
      className={`flex h-7 w-11 items-center rounded-full p-1 transition ${
        enabled ? "justify-end bg-[var(--brand)]" : "justify-start bg-[#f1f1f3]"
      }`}
      aria-pressed={enabled}
    >
      <span className="h-5 w-5 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)]" />
    </button>
  );
}
