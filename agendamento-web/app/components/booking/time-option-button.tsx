import { cn } from "@/lib/cn";
import type { TimeOption } from "@/types/schedule";

const timeOptionStyles = {
  available: "border-[#3E3C41] bg-[#2E2C30] text-[#B2AFB6]",
  disabled: "border-[#2E2C30] bg-transparent text-[#3E3C41]",
  selected: "border-[#B8952E] bg-[#2E2C30] text-[#B8952E]",
};

type TimeOptionButtonProps = {
  option: TimeOption;
  state?: "available" | "disabled" | "selected";
  onClick?: () => void;
};

export function TimeOptionButton({ option, state, onClick }: TimeOptionButtonProps) {
  const finalState = state ?? option.state ?? "available";
  const isDisabled = finalState === "disabled";

  return (
    <button
      className={cn(
        "flex h-10 w-[78.5px] items-center justify-center rounded-lg border p-0 text-base leading-6 font-normal transition-all",
        timeOptionStyles[finalState],
        !isDisabled && "cursor-pointer hover:border-[#B8952E]"
      )}
      disabled={isDisabled}
      onClick={onClick}
      type="button"
    >
      {option.label}
    </button>
  );
}
