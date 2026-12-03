/**
 * The Dhruti mark: two nested "D" outlines sharing one stem, with a single
 * solid node where the inner bowl meets it.
 *
 * "Dhruti" means steadiness — resolve that holds under load. The nesting is
 * the system holding its shape from the outside in (deployment, engine,
 * logic); the node is the one live point a running system has. Drawn as
 * hairlines in currentColor so it takes whatever ink the context gives it,
 * and built on the same 1px-stroke vocabulary as the 3D object.
 */
export function LogoMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 4H15a12 12 0 0 1 0 24H5Z" />
      <path d="M5 10H14.5a6 6 0 0 1 0 12H5" />
      <rect x="12" y="13.25" width="5.5" height="5.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
