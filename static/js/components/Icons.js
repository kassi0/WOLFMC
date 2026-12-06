import { html } from "../html.js";

function Svg({ size = 18, children, viewBox = "0 0 24 24", fill = "none" }) {
  return html`
    <svg
      width=${size}
      height=${size}
      viewBox=${viewBox}
      fill=${fill}
      stroke=${fill === "none" ? "currentColor" : "none"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      ${children}
    </svg>
  `;
}

export const MapPinIcon = (p) => html`
  <${Svg} ...${p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </${Svg}>
`;

export const ShieldIcon = (p) => html`
  <${Svg} ...${p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </${Svg}>
`;

export const CalendarIcon = (p) => html`
  <${Svg} ...${p}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </${Svg}>
`;

export const UsersIcon = (p) => html`
  <${Svg} ...${p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </${Svg}>
`;

export const AwardIcon = (p) => html`
  <${Svg} ...${p}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </${Svg}>
`;

export const CompassIcon = (p) => html`
  <${Svg} ...${p}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </${Svg}>
`;

export const MusicIcon = (p) => html`
  <${Svg} ...${p}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </${Svg}>
`;

export const ArrowRightIcon = (p) => html`
  <${Svg} ...${p}>
    <line x1="5" x2="19" y1="12" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </${Svg}>
`;

export const ArrowUpIcon = (p) => html`
  <${Svg} ...${p}>
    <line x1="12" x2="12" y1="19" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </${Svg}>
`;

export const ChevronLeftIcon = (p) => html`
  <${Svg} ...${p}>
    <polyline points="15 18 9 12 15 6" />
  </${Svg}>
`;

export const ChevronRightIcon = (p) => html`
  <${Svg} ...${p}>
    <polyline points="9 18 15 12 9 6" />
  </${Svg}>
`;

export const PauseIcon = (p) => html`
  <${Svg} ...${p}>
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </${Svg}>
`;

export const PlayIcon = (p) => html`
  <${Svg} ...${p}>
    <polygon points="6 3 20 12 6 21 6 3" />
  </${Svg}>
`;

export const SendIcon = (p) => html`
  <${Svg} ...${p}>
    <line x1="22" x2="11" y1="2" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </${Svg}>
`;

export const ExternalLinkIcon = (p) => html`
  <${Svg} ...${p}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" x2="21" y1="14" y2="3" />
  </${Svg}>
`;

export const CheckCircleIcon = (p) => html`
  <${Svg} ...${p}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </${Svg}>
`;

export const AlertCircleIcon = (p) => html`
  <${Svg} ...${p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </${Svg}>
`;

export const MenuIcon = (p) => html`
  <${Svg} ...${p}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </${Svg}>
`;

export const XIcon = (p) => html`
  <${Svg} ...${p}>
    <line x1="18" x2="6" y1="6" y2="18" />
    <line x1="6" x2="18" y1="6" y2="18" />
  </${Svg}>
`;

export const FacebookIcon = ({ size = 18 }) => html`
  <${Svg} size=${size} fill="currentColor">
    <path d="M24 12.073c0 5.989-4.394 10.954-10.13 11.855v-8.363h2.789l0.531-3.46H13.87V9.86c0-.947.464-1.869 1.95-1.869h1.509V5.045s-1.37-.234-2.679-.234c-2.734 0-4.52 1.657-4.52 4.656v2.637H7.091v3.46h3.039v8.363C4.395 23.025 0 18.061 0 12.073c0-6.627 5.373-12 12-12s12 5.445 12 12z" />
  </${Svg}>
`;

export const InstagramIcon = ({ size = 18 }) => html`
  <${Svg} size=${size} fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </${Svg}>
`;
