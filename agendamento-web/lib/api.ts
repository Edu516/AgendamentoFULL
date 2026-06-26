import type { Appointment } from "@/types/schedule";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5233";

export async function fetchAppointments(): Promise<Appointment[]> {
  const response = await fetch(`${API_BASE_URL}/api/Agendamento`);
  if (!response.ok) {
    throw new Error("Erro ao buscar agendamentos");
  }
  const data = await response.json();
  
  return data.map((item: any) => {
    // Extrai a data no formato YYYY-MM-DD
    const date = item.dia ? item.dia.split("T")[0] : "";
    // Extrai o horário no formato HH:MM
    const time = item.horario ? item.horario.split("T")[1]?.substring(0, 5) || "" : "";
    
    return {
      id: String(item.id),
      client: item.nome,
      date,
      time,
    };
  });
}

export async function createAppointment(client: string, date: string, time: string): Promise<Appointment> {
  const body = {
    nome: client,
    dia: `${date}T00:00:00`,
    horario: `${date}T${time}:00`,
    numeroContato: "",
  };

  const response = await fetch(`${API_BASE_URL}/api/Agendamento`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar agendamento");
  }

  const item = await response.json();
  const resDate = item.dia ? item.dia.split("T")[0] : "";
  const resTime = item.horario ? item.horario.split("T")[1]?.substring(0, 5) || "" : "";

  return {
    id: String(item.id),
    client: item.nome,
    date: resDate,
    time: resTime,
  };
}

export async function deleteAppointment(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/Agendamento/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erro ao excluir agendamento");
  }
}
