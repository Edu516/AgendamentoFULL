export type IconName = "calendar" | "chevron" | "user" | "sun" | "afternoon" | "moon" | "pin" | "trash";

export type Appointment = {
  id: string;
  client: string;
  date: string;
  time: string;
};

export type SchedulePeriod = {
  icon: Extract<IconName, "sun" | "afternoon" | "moon">;
  title: string;
  range: string;
  appointments: Appointment[];
};

export type TimeOptionState = "available" | "disabled" | "selected";

export type TimeOption = {
  label: string;
  state?: TimeOptionState;
};

export type TimeGroup = {
  title: string;
  options: TimeOption[];
};
