export function SectionActions({ muted = false }: { muted?: boolean }) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        className={`rounded-[10px] border px-6 py-3 text-[15px] font-semibold ${
          muted
            ? "border-[#e6e7ea] bg-white text-[#c7ccd5]"
            : "border-[var(--border-strong)] bg-white text-[#4d5460]"
        }`}
      >
        Cancel
      </button>
      <button
        type="button"
        className={`rounded-[10px] px-6 py-3 text-[15px] font-semibold text-white ${
          muted ? "bg-[#ffbf72]" : "bg-[var(--brand)]"
        }`}
      >
        Save
      </button>
    </div>
  );
}
