interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const boxClass =
    size === 'sm'
      ? 'w-7 h-7 rounded-[7px] px-[5px] py-[5px] gap-[2.5px]'
      : 'w-9 h-9 rounded-[9px] px-[6px] py-[7px] gap-[3px]';

  const barWidth = size === 'sm' ? 'w-[3.5px]' : 'w-[5px]';

  return (
    <span
      aria-hidden="true"
      className={`${boxClass} group bg-[#4338CA] flex items-end justify-center shrink-0 shadow-sm transition-transform duration-state-change ease-state-change hover:scale-105`}
    >
      <span
        className={`${barWidth} h-[45%] rounded-[1px] bg-[#06B6D4] origin-bottom transition-transform duration-200 group-hover:scale-y-110`}
      />
      <span
        className={`${barWidth} h-[73%] rounded-[1px] bg-[#06B6D4] origin-bottom transition-transform duration-200 delay-75 group-hover:scale-y-105`}
      />
      <span
        className={`${barWidth} h-full rounded-[1px] bg-[#C7F22E] origin-bottom transition-transform duration-200 delay-150`}
      />
    </span>
  );
}
