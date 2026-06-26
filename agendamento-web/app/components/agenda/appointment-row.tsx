import { AppIcon } from "@/components/ui/app-icon";
import type { Appointment } from "@/types/schedule";

type AppointmentRowProps = {
  appointment: Appointment;
  onDelete: (id: string) => void;
};

export function AppointmentRow({ appointment, onDelete }: AppointmentRowProps) {
  return (
    <div className="flex h-8 w-[642px] items-center gap-5 rounded-lg py-1 hover:bg-[#232225] px-2 -mx-2 transition-colors">
      <strong className="w-12 text-center text-base leading-6 font-bold text-[#B2AFB6]">{appointment.time}</strong>
      <span className="flex-1 text-base leading-6 font-normal text-[#B2AFB6]">{appointment.client}</span>
      <button
        onClick={() => onDelete(appointment.id)}
        type="button"
        className="flex h-6 w-6 items-center justify-center rounded bg-transparent text-[#98959D] hover:text-[#F75A5A] hover:bg-[#2E2C30] cursor-pointer transition-all border-0"
        aria-label="Remover agendamento"
      >
        <AppIcon name="trash" size={16} muted />
      </button>
    </div>
  );
}
