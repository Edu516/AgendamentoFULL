import type { FormEvent } from "react";
import { ClientField } from "@/components/booking/client-field";
import { TimeGroup } from "@/components/booking/time-group";
import { DateField } from "@/components/ui/date-field";
import type { TimeGroup as TimeGroupType } from "@/types/schedule";

type BookingPanelProps = {
  date: string;
  clientName: string;
  selectedTime: string | null;
  timeGroups: TimeGroupType[];
  disabledTimes: string[];
  onDateChange: (date: string) => void;
  onClientNameChange: (name: string) => void;
  onTimeSelect: (time: string) => void;
  onSubmit: () => void;
};

export function BookingPanel({
  date,
  clientName,
  selectedTime,
  timeGroups,
  disabledTimes,
  onDateChange,
  onClientNameChange,
  onTimeSelect,
  onSubmit,
}: BookingPanelProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (clientName.trim() && selectedTime) {
      onSubmit();
    }
  };

  const isFormValid = clientName.trim() !== "" && selectedTime !== null;

  return (
    <aside className="absolute top-3 bottom-3 left-3 flex w-[498px] flex-col items-start gap-6 rounded-xl bg-[#232225] p-20">
      <header className="flex w-[338px] flex-col gap-1">
        <h1 className="m-0 text-2xl leading-8 font-bold text-[#F5F4F5]">Agende um atendimento</h1>
        <p className="m-0 w-[338px] text-sm leading-5 font-normal text-[#98959D]">
          Selecione data, horário e informe o nome do cliente para criar o agendamento
        </p>
      </header>

      <form className="flex w-[338px] flex-col gap-8" onSubmit={handleSubmit}>
        <label className="flex w-[338px] flex-col gap-2">
          <span className="text-base leading-6 font-bold text-[#B2AFB6]">Data</span>
          <DateField value={date} onChange={onDateChange} />
        </label>

        <fieldset className="flex h-[308px] w-[338px] flex-col gap-2 border-0 p-0">
          <legend className="text-base leading-6 font-bold text-[#B2AFB6]">Horários</legend>
          <div className="flex w-[338px] flex-col gap-3">
            {timeGroups.map((group) => (
              <TimeGroup
                group={group}
                key={group.title}
                selectedTime={selectedTime}
                disabledTimes={disabledTimes}
                onTimeSelect={onTimeSelect}
              />
            ))}
          </div>
        </fieldset>

        <ClientField value={clientName} onChange={onClientNameChange} />

        <button
          className="flex h-14 w-[338px] items-center justify-center rounded-lg border-0 bg-[#B8952E] px-4 text-sm leading-5 font-bold text-[#050505] transition-colors disabled:bg-[#2E2C30] disabled:text-[#3E3C41] disabled:cursor-not-allowed cursor-pointer"
          disabled={!isFormValid}
          type="submit"
        >
          AGENDAR
        </button>
      </form>
    </aside>
  );
}
