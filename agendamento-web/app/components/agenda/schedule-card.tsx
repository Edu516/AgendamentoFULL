import { AppointmentRow } from "@/components/agenda/appointment-row";
import { AppIcon } from "@/components/ui/app-icon";
import type { SchedulePeriod } from "@/types/schedule";

type ScheduleCardProps = {
  period: SchedulePeriod;
  onDelete: (id: string) => void;
};

export function ScheduleCard({ period, onDelete }: ScheduleCardProps) {
  const hasAppointments = period.appointments.length > 0;

  return (
    <section className="flex w-[682px] flex-col overflow-hidden rounded-lg border border-[#2E2C30] min-h-[116px]">
      <header className="flex h-11 w-full items-center gap-3 border-b border-[#2E2C30] px-5 py-3">
        <AppIcon name={period.icon} />
        <span className="flex-1 text-sm leading-5 font-normal text-[#98959D]">{period.title}</span>
        <time className="text-sm leading-5 font-normal text-[#7A767F]">{period.range}</time>
      </header>

      <div className="flex flex-1 flex-col justify-center gap-2 p-5">
        {hasAppointments ? (
          period.appointments.map((appointment) => (
            <AppointmentRow
              appointment={appointment}
              key={appointment.id}
              onDelete={onDelete}
            />
          ))
        ) : (
          <span className="text-sm leading-5 font-normal text-[#7A767F]">
            Você ainda não tem agendamentos cadastrados nesse período.
          </span>
        )}
      </div>
    </section>
  );
}
