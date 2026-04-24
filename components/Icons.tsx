import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

function wrapPath(children: ReactNode, className?: string) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function BellIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M15 17H9c-1.9 0-3.4-.5-3.4-2.4v-3.1A6.4 6.4 0 0 1 12 5a6.4 6.4 0 0 1 6.4 6.5v3.1C18.4 16.5 16.9 17 15 17Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>,
    className,
  );
}

export function StarIcon({ className }: IconProps) {
  return wrapPath(
    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.9L12 3Z" />,
    className,
  );
}

export function ShareIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <circle cx="18" cy="5" r="2.2" />
      <circle cx="6" cy="12" r="2.2" />
      <circle cx="18" cy="19" r="2.2" />
      <path d="m8 12 7.5-5" />
      <path d="M8 12l7.5 5" />
    </>,
    className,
  );
}

export function ClockIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.8v5.2l3 1.7" />
    </>,
    className,
  );
}

export function EyeIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M2.6 12s3.2-5.5 9.4-5.5 9.4 5.5 9.4 5.5-3.2 5.5-9.4 5.5S2.6 12 2.6 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>,
    className,
  );
}

export function EyeOffIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M3.5 3.5 20.5 20.5" />
      <path d="M10.6 6.7A10.2 10.2 0 0 1 12 6.5c6.2 0 9.4 5.5 9.4 5.5a16.4 16.4 0 0 1-3.5 4.1" />
      <path d="M13.9 14.3A2.5 2.5 0 0 1 9.7 10" />
      <path d="M6.5 8A15.9 15.9 0 0 0 2.6 12s3.2 5.5 9.4 5.5a10.5 10.5 0 0 0 3-.4" />
    </>,
    className,
  );
}

export function SearchIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>,
    className,
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return wrapPath(<path d="m6 9 6 6 6-6" />, className);
}

export function PlusIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>,
    className,
  );
}

export function TrashIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M4.5 7.5h15" />
      <path d="M9.5 3.8h5l.7 2.7h-6.4l.7-2.7Z" />
      <path d="M7.5 7.5v11h9v-11" />
      <path d="M10.3 10.5v5.5" />
      <path d="M13.7 10.5v5.5" />
    </>,
    className,
  );
}

export function UploadIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M12 16V8" />
      <path d="m8.8 11.2 3.2-3.2 3.2 3.2" />
      <path d="M5 18.5h14" />
    </>,
    className,
  );
}

export function PencilIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="m15.2 5 3.8 3.8" />
      <path d="m4.5 19.5 3.9-.8 9.8-9.8a1.8 1.8 0 0 0 0-2.6l-1.5-1.5a1.8 1.8 0 0 0-2.6 0L4.3 14.6l-.8 3.9Z" />
    </>,
    className,
  );
}

export function MoreVerticalIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <circle cx="12" cy="5.5" r="1.2" />
      <circle cx="12" cy="12" r="1.2" />
      <circle cx="12" cy="18.5" r="1.2" />
    </>,
    className,
  );
}

export function GraduationIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="m3.5 9 8.5-4 8.5 4-8.5 4-8.5-4Z" />
      <path d="M7 11.2v4.3c0 1.4 2.4 2.5 5 2.5s5-1.1 5-2.5v-4.3" />
      <path d="M20.5 10v5.5" />
    </>,
    className,
  );
}

export function CertificateIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M7.5 4.5h7l4 4v10a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2Z" />
      <path d="M14.5 4.5v4h4" />
      <path d="M9 12h6" />
      <path d="M9 15h4" />
    </>,
    className,
  );
}

export function TrophyIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M8 5.5h8V8a4 4 0 0 1-8 0V5.5Z" />
      <path d="M8 7H5.8A1.8 1.8 0 0 0 4 8.8 3.7 3.7 0 0 0 7.7 12H8" />
      <path d="M16 7h2.2A1.8 1.8 0 0 1 20 8.8 3.7 3.7 0 0 1 16.3 12H16" />
      <path d="M12 12v3.2" />
      <path d="M8.5 20h7" />
      <path d="M9.5 17.2h5" />
    </>,
    className,
  );
}

export function FileIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M7.5 4.5h7l4 4v10a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2Z" />
      <path d="M14.5 4.5v4h4" />
    </>,
    className,
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.4l-.5 3.5h-2.9V24C19.6 23.1 24 18.1 24 12.1Z" />
    </svg>
  );
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.7 3.5A1.9 1.9 0 1 1 4.7 7.3a1.9 1.9 0 0 1 0-3.8ZM3 8.9h3.4V21H3V8.9Zm5.4 0h3.3v1.7h.1c.5-.9 1.7-2 3.5-2 3.8 0 4.5 2.4 4.5 5.6V21h-3.4v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H8.4V8.9Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>,
    className,
  );
}

export function BriefcaseIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <rect x="2" y="9" width="20" height="12" rx="2" />
      <path d="M16 9V7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M12 13v4" />
      <path d="M2 13h20" />
    </>,
    className,
  );
}

export function UsersIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>,
    className,
  );
}

export function CheckCircleIcon({ className }: IconProps) {
  return wrapPath(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-5" />
    </>,
    className,
  );
}
