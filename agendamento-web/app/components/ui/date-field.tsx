import { cn } from "@/lib/cn";
import { AppIcon } from "@/components/ui/app-icon";

type DateFieldProps = {
  value: string;
  onChange?: (value: string) => void;
  compact?: boolean;
};

export function DateField({
  value,
  onChange,
  compact = false,
}: DateFieldProps) {
  const formatDateForDisplay = (dateStr: string) => {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const [year, month, day] = parts;
      return `${day}/${month}/${year}`;
    }
    return dateStr;
  };

  return (
    <div
      className={cn(
        "relative flex h-12 items-center gap-2 rounded-lg border border-[#3E3C41] px-3 text-base leading-6 font-normal text-[#B2AFB6] focus-within:border-[#B8952E] hover:border-[#B8952E] transition-colors",
        compact ? "w-[152px]" : "w-[338px]",
      )}
    >
      <AppIcon name="calendar" />
      <span className="min-w-0 flex-1">{formatDateForDisplay(value)}</span>
      <AppIcon muted name="chevron" size={16} />
      {onChange && (
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      )}
    </div>
  );
}
