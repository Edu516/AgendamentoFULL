import { ScheduleCard } from "@/components/agenda/schedule-card";
import { DateField } from "@/components/ui/date-field";
import type { Appointment, SchedulePeriod } from "@/types/schedule";

type AgendaPanelProps = {
  date: string;
  appointments: Appointment[];
  onDateChange: (date: string) => void;
  onDeleteAppointment: (id: string) => void;
};

export function AgendaPanel({ date, appointments, onDateChange, onDeleteAppointment }: AgendaPanelProps) {
  // 1. Filtrar os agendamentos pela data selecionada
  const dailyAppointments = appointments.filter((app) => app.date === date);

  // 2. Ordenar cronologicamente por horário
  const sortedAppointments = [...dailyAppointments].sort((a, b) => a.time.localeCompare(b.time));

  // 3. Agrupar em períodos usando reduce
  const periodsData = sortedAppointments.reduce(
    (acc, app) => {
      const hour = parseInt(app.time.split(":")[0], 10);
      if (hour >= 9 && hour <= 12) {
        acc.morning.push(app);
      } else if (hour >= 13 && hour <= 18) {
        acc.afternoon.push(app);
      } else if (hour >= 19 && hour <= 21) {
        acc.evening.push(app);
      }
      return acc;
    },
    { morning: [] as Appointment[], afternoon: [] as Appointment[], evening: [] as Appointment[] }
  );

  // 4. Mapear para a estrutura SchedulePeriod
  const periods: SchedulePeriod[] = [
    {
      icon: "sun",
      title: "Manhã",
      range: "09h-12h",
      appointments: periodsData.morning,
    },
    {
      icon: "afternoon",
      title: "Tarde",
      range: "13h-18h",
      appointments: periodsData.afternoon,
    },
    {
      icon: "moon",
      title: "Noite",
      range: "19h-21h",
      appointments: periodsData.evening,
    },
  ];

  return (
    <main className="absolute top-3 right-3 bottom-3 left-[522px] flex flex-col items-center gap-8 px-28 py-20">
      <header className="flex h-14 w-[682px] items-start gap-3">
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="m-0 text-2xl leading-8 font-bold text-[#F5F4F5]">Sua agenda</h2>
          <p className="m-0 text-sm leading-5 font-normal text-[#98959D]">Consulte os seus cortes de cabelo agendados por dia</p>
        </div>
        <DateField compact value={date} onChange={onDateChange} />
      </header>

      <div className="flex w-[682px] flex-col gap-3">
        {periods.map((period) => (
          <ScheduleCard key={period.title} period={period} onDelete={onDeleteAppointment} />
        ))}
      </div>
    </main>
  );
}
