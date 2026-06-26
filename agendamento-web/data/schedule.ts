import type { Appointment, TimeGroup } from "@/types/schedule";

export const defaultDate = "2024-01-10"; // Usando formato padrão YYYY-MM-DD para compatibilidade com input date

export const initialAppointments: Appointment[] = [
  { id: "1", client: "Ryan Dorwart", date: "2024-01-10", time: "11:00" },
  { id: "2", client: "Livia Curtis", date: "2024-01-10", time: "13:00" },
  { id: "3", client: "Randy Calzoni", date: "2024-01-10", time: "14:00" },
  { id: "4", client: "Marley Franci", date: "2024-01-10", time: "16:00" },
  { id: "5", client: "Jaylon Korsgaard", date: "2024-01-10", time: "17:00" },
  { id: "6", client: "Maria Herwitz", date: "2024-01-10", time: "21:00" },
];

export const timeGroups: TimeGroup[] = [
  {
    title: "Manhã",
    options: [
      { label: "09:00" },
      { label: "10:00" },
      { label: "11:00" },
      { label: "12:00" },
    ],
  },
  {
    title: "Tarde",
    options: [
      { label: "13:00" },
      { label: "14:00" },
      { label: "15:00" },
      { label: "16:00" },
      { label: "17:00" },
      { label: "18:00" },
    ],
  },
  {
    title: "Noite",
    options: [
      { label: "19:00" },
      { label: "20:00" },
      { label: "21:00" },
    ],
  },
];

