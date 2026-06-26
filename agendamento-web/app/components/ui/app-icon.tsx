import type { ReactNode } from "react";
import type { IconName } from "@/types/schedule";

type AppIconProps = {
  name: IconName;
  size?: number;
  muted?: boolean;
};

export function AppIcon({ name, size = 20, muted = false }: AppIconProps) {
  const stroke = muted ? "#98959D" : "#B8952E";
  const darkStroke = muted ? "#98959D" : "#846F2E";

  const icons: Record<IconName, ReactNode> = {
    calendar: (
      <path
        d="M6 2.5v3M14 2.5v3M3.5 8h13M5.5 4h9A2.5 2.5 0 0 1 17 6.5v8A2.5 2.5 0 0 1 14.5 17h-9A2.5 2.5 0 0 1 3 14.5v-8A2.5 2.5 0 0 1 5.5 4Z"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    ),
    chevron: (
      <path
        d="m4 6 4 4 4-4"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    ),
    user: (
      <path
        d="M10 10.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2ZM3.8 17c.65-2.8 2.92-4.4 6.2-4.4s5.55 1.6 6.2 4.4"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    ),
    sun: (
      <path
        d="M10 2.6v1.6M10 15.8v1.6M17.4 10h-1.6M4.2 10H2.6M15.2 4.8 14 6M6 14l-1.2 1.2M15.2 15.2 14 14M6 6 4.8 4.8M10 6.3a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 0 1 0-7.4Z"
        fill="none"
        stroke={darkStroke}
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    ),
    afternoon: (
      <path
        d="M3 13.5h14M5.2 10.6a5.1 5.1 0 0 1 9.6 0M10 3.2v2M15 5l-1.4 1.4M5 5l1.4 1.4"
        fill="none"
        stroke={darkStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    ),
    moon: (
      <path
        d="M14.9 13.7A6.8 6.8 0 0 1 6.3 5.1 6.8 6.8 0 1 0 14.9 13.7Z"
        fill="none"
        stroke={darkStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    ),
    pin: (
      <path
        d="M12.5 3.5 6.8 9.2 3.5 5.9 2.2 7.2l4.6 4.6 7-7-1.3-1.3Z"
        fill={stroke}
      />
    ),
    trash: (
      <path
        d="M3 4h10M4.5 4v9.5A1.5 1.5 0 0 0 6 15h4a1.5 1.5 0 0 0 1.5-1.5V4M5.5 4V2.5A1.5 1.5 0 0 1 7 1h2a1.5 1.5 0 0 1 1.5 1.5V4M6.5 7v5M9.5 7v5"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      height={size}
      viewBox={
        name === "chevron" || name === "pin" || name === "trash"
          ? "0 0 16 16"
          : "0 0 20 20"
      }
      width={size}
    >
      {icons[name]}
    </svg>
  );
}
