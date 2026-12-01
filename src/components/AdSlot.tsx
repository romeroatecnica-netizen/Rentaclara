import {useEffect, useRef} from 'react';

interface AdSlotProps {
  slotId: string;
  label: string;
  variant?: 'horizontal' | 'bottom';
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({slotId, label, variant = 'horizontal'}: AdSlotProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // AdSense script blocked or not yet loaded
    }
  }, [slotId]);

  const heightClass =
    variant === 'bottom' ? 'min-h-[120px] sm:min-h-[250px]' : 'min-h-[100px] sm:min-h-[112px]';

  return (
    <aside
      aria-label={label}
      className={`ad-slot-container print:hidden bg-white border border-slate-200 rounded-xl p-3 flex flex-col justify-between ${heightClass}`}
    >
      <div className="text-[11px] font-medium text-slate-400 tracking-wide mb-1.5 select-none">
        {label}
      </div>
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <ins
          className="adsbygoogle block w-full"
          style={{display: 'block', minHeight: variant === 'bottom' ? '210px' : '82px'}}
          data-ad-client="ca-pub-4319665628083464"
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
