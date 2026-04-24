import { SearchIcon } from "@/components/Icons";

export function SearchInput({ placeholder = "Search" }: { placeholder?: string }) {
  return (
    <div className="relative w-full max-w-[320px]">
      <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7f8794]" />
      <input
        className="h-14 w-full rounded-[10px] border border-[var(--border-strong)] bg-white pl-12 pr-4 text-[16px] text-[var(--heading)]"
        placeholder={placeholder}
      />
    </div>
  );
}
