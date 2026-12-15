import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function DielineCaliperIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M5 7h22v18H5z" />
      <path d="M5 13h22" strokeDasharray="3 2" />
      <path d="M12 7v18" strokeDasharray="3 2" />
      <path d="M22 3v4M10 3v4M5 28h22" />
    </svg>
  );
}

export function OffsetCylinderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <circle cx="11" cy="11" r="6" />
      <circle cx="21" cy="19" r="6" />
      <circle cx="11" cy="11" r="1.5" />
      <circle cx="21" cy="19" r="1.5" />
      <path d="M4 26h24" />
    </svg>
  );
}

export function CorrugationFluteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M3 8h26M3 24h26" />
      <path d="M3 16c2.2-6 4.4-6 6.5 0s4.3 6 6.5 0 4.3-6 6.5 0 4.3 6 6.5 0" />
    </svg>
  );
}

export function FoilStampIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M6 25h20" />
      <path d="M9 21h14l-2-8H11l-2 8z" />
      <path d="M16 4v9" />
      <path d="M12 8l4-4 4 4" />
      <path d="M13 17h6" />
    </svg>
  );
}

export function QualityGaugeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M5 22a11 11 0 1 1 22 0" />
      <path d="M16 22l5-7" />
      <circle cx="16" cy="22" r="2" />
      <path d="M8 26h16" />
    </svg>
  );
}

export function DispatchRouteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <rect x="3" y="9" width="16" height="13" />
      <path d="M19 13h6l4 4v5h-10V13z" />
      <circle cx="9" cy="24" r="2.5" />
      <circle cx="24" cy="24" r="2.5" />
    </svg>
  );
}
