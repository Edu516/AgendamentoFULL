"use client";

import { useState, useEffect } from "react";
import { Logo } from "@/components/ui/logo";
import { BookingPanel } from "@/components/booking/booking-panel";
import { AgendaPanel } from "@/components/agenda/agenda-panel";
import { defaultDate, timeGroups } from "@/data/schedule";
import {
  fetchAppointments,
  createAppointment,
  deleteAppointment,
} from "@/lib/api";
import type { Appointment } from "@/types/schedule";

export default function Home() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(defaultDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchAppointments();
      setAppointments(data);
    } catch (err: any) {
      setError(
        "Não foi possível carregar os agendamentos. Verifique se o servidor backend está ativo.",
      );
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddAppointment = async () => {
    if (!selectedTime || !clientName.trim()) return;

    // Verificar duplicação de horário na mesma data localmente
    const isBooked = appointments.some(
      (app) => app.date === selectedDate && app.time === selectedTime,
    );
    if (isBooked) {
      alert("Este horário já está ocupado para a data selecionada.");
      return;
    }

    try {
      setIsLoading(true);
      const newApp = await createAppointment(
        clientName.trim(),
        selectedDate,
        selectedTime,
      );
      setAppointments((prev) => [...prev, newApp]);
      setClientName("");
      setSelectedTime(null);
    } catch (err) {
      alert("Falha ao salvar o agendamento no servidor.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    try {
      setIsLoading(true);
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((app) => app.id !== id));
    } catch (err) {
      alert("Falha ao excluir o agendamento no servidor.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Computar horários já ocupados para a data selecionada
  const disabledTimes = appointments
    .filter((app) => app.date === selectedDate)
    .map((app) => app.time);

  return (
    <div className="relative h-[900px] w-[1440px] overflow-hidden bg-[#19181B]">
      <div className="absolute top-0 left-0 flex h-14 w-[139px] items-center rounded-br-xl bg-[#2E2C30] px-5 py-3 z-10">
        <Logo />
      </div>
      <BookingPanel
        date={selectedDate}
        clientName={clientName}
        selectedTime={selectedTime}
        timeGroups={timeGroups}
        disabledTimes={disabledTimes}
        onDateChange={setSelectedDate}
        onClientNameChange={setClientName}
        onTimeSelect={setSelectedTime}
        onSubmit={handleAddAppointment}
      />
      {error ? (
        <main className="absolute top-3 right-3 bottom-3 left-[522px] flex flex-col items-center justify-center gap-6 px-28 py-20 text-center">
          <p className="text-[#F75A5A] text-lg font-bold w-[400px] leading-6">
            {error}
          </p>
          <button
            onClick={loadData}
            type="button"
            className="flex h-12 px-6 items-center justify-center rounded-lg border-0 bg-[#B8952E] text-sm leading-5 font-bold text-[#050505] cursor-pointer hover:bg-[#846F2E] transition-colors"
          >
            Tentar Novamente
          </button>
        </main>
      ) : (
        <AgendaPanel
          date={selectedDate}
          appointments={appointments}
          onDateChange={setSelectedDate}
          onDeleteAppointment={handleDeleteAppointment}
        />
      )}
      {isLoading && (
        <div className="absolute inset-0 bg-[#19181B]/70 flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#B8952E] border-t-transparent rounded-full animate-spin" />
            <span className="text-[#B2AFB6] text-sm font-semibold tracking-wide">
              Carregando dados...
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
