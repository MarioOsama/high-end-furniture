/* Stroke icons copied from the approved design. All decorative (aria-hidden). */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (sw: number): P => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: sw,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const WhatsAppIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.5-1-2-2l1-1-1-2z" />
  </svg>
);
export const ChatIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
  </svg>
);
export const ShieldIcon = ({ sw = 1.7, ...p }: P & { sw?: number }) => (
  <svg {...base(sw)} {...p}>
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
export const WrenchIcon = ({ sw = 1.7, ...p }: P & { sw?: number }) => (
  <svg {...base(sw)} {...p}>
    <path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z" />
  </svg>
);
export const CubeIcon = ({ sw = 1.7, ...p }: P & { sw?: number }) => (
  <svg {...base(sw)} {...p}>
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
  </svg>
);
export const TruckIcon = ({ sw = 1.7, ...p }: P & { sw?: number }) => (
  <svg {...base(sw)} {...p}>
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </svg>
);
export const HomeIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M3 21V9l9-6 9 6v12" />
    <path d="M9 21v-6h6v6" />
  </svg>
);
export const StarIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
  </svg>
);
export const RulerIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M3 21l18-18M7 21l-4-4M11 17l-2-2M15 13l-2-2M19 9l-2-2" />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base(2.2)} {...p}>
    <path d="M5 12l5 5 9-10" />
  </svg>
);
export const UploadIcon = (p: P) => (
  <svg {...base(1.8)} {...p}>
    <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(2)} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(2)} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(2)} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base(2)} {...p}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base(2)} {...p}>
    <path d="M15 6l-6 6 6 6" />
  </svg>
);

export const BrandMark = () => (
  <svg className="brand-mark" viewBox="0 0 64 44" aria-hidden="true">
    <rect x="10" y="0" width="21" height="23" rx="4" fill="#E58A2E" />
    <rect x="33" y="0" width="21" height="23" rx="4" fill="#E58A2E" />
    <rect x="0" y="13" width="12" height="30" rx="4" fill="#D37A22" />
    <rect x="52" y="13" width="12" height="30" rx="4" fill="#D37A22" />
    <rect x="13" y="25" width="38" height="18" rx="4" fill="#EE9640" />
  </svg>
);
