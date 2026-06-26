import { TimeOptionButton } from "@/components/booking/time-option-button";
import type { TimeGroup as TimeGroupType } from "@/types/schedule";

type TimeGroupProps = {
  group: TimeGroupType;
  selectedTime: string | null;
  disabledTimes: string[];
  onTimeSelect: (time: string) => void;
};

export function TimeGroup({ group, selectedTime, disabledTimes, onTimeSelect }: TimeGroupProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm leading-5 font-normal text-[#98959D]">{group.title}</span>
      <div className="flex flex-wrap gap-2">
        {group.options.map((option) => {
          const isSelected = selectedTime === option.label;
          const isDisabled = disabledTimes.includes(option.label);
          const state = isDisabled ? "disabled" : isSelected ? "selected" : "available";

          return (
            <TimeOptionButton
              key={`${group.title}-${option.label}`}
              option={option}
              state={state}
              onClick={() => onTimeSelect(option.label)}
            />
          );
        })}
      </div>
    </div>
  );
}
