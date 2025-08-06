import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a5 5 0 0 0-5 5c0 2.06.94 3.88 2.39 5.01L6 22h12l-3.39-9.99A5.01 5.01 0 0 0 17 7a5 5 0 0 0-5-5z" />
      <path d="M12 2v10" />
      <path d="M17 7a5 5 0 0 0-10 0" />
    </svg>
  );
}
