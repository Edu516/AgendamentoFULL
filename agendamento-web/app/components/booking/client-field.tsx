import { AppIcon } from "@/components/ui/app-icon";

type ClientFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ClientField({ value, onChange }: ClientFieldProps) {
  return (
    <label className="flex w-[338px] flex-col gap-2">
      <span className="text-base leading-6 font-bold text-[#B2AFB6]">Cliente</span>
      <div className="flex h-12 w-[338px] items-center gap-2 rounded-lg border border-[#3E3C41] px-3 text-base leading-6 font-normal text-[#B2AFB6] focus-within:border-[#B8952E] hover:border-[#B8952E] transition-colors">
        <AppIcon name="user" />
        <input
          type="text"
          placeholder="Nome do cliente"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1 bg-transparent border-none outline-none text-[#F5F4F5] placeholder-[#7A767F]"
        />
      </div>
    </label>
  );
}
