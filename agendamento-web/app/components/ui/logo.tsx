export function Logo() {
  return (
    <div
      aria-label="HairDay"
      className="relative flex h-8 w-[99px] items-center"
    >
      <span className="text-xl leading-6 font-bold text-[#B8952E]">
        HairDay
      </span>
      <svg
        aria-hidden="true"
        className="absolute top-[3px] -right-1 -rotate-12"
        height="24"
        viewBox="0 0 24 24"
        width="24"
      >
        <path
          d="m14.2 10.6-5.8 8.5"
          fill="none"
          stroke="#B8952E"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <path
          d="m8.8 9.8-4.2-2"
          fill="none"
          stroke="#B8952E"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <circle
          cx="15.9"
          cy="8.2"
          fill="none"
          r="2.2"
          stroke="#B8952E"
          strokeWidth="1.8"
        />
        <circle
          cx="6.2"
          cy="19.1"
          fill="none"
          r="2.2"
          stroke="#B8952E"
          strokeWidth="1.8"
        />
      </svg>
    </div>
  );
}
