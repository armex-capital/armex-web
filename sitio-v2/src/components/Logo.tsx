import {
  LOGO_M_SVG,
  LOGO_M_VIEWBOX,
  LOGO_WORDMARK_SVG,
  LOGO_WORDMARK_VIEWBOX,
} from "@/lib/logo-data";

type Props = { className?: string; title?: string };

/** La "M" de Armex. Toma el color del texto (currentColor). */
export function LogoMark({ className, title }: Props) {
  return (
    <svg
      viewBox={LOGO_M_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: LOGO_M_SVG }}
    />
  );
}

/** Texto "ARMEX CAPITAL" del logo oficial. */
export function LogoWordmark({ className }: Props) {
  return (
    <svg
      viewBox={LOGO_WORDMARK_VIEWBOX}
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: LOGO_WORDMARK_SVG }}
    />
  );
}

/** Logo horizontal: M + ARMEX CAPITAL. */
export function LogoLockup({ className }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`} aria-label="Armex Capital" role="img">
      <LogoMark className="h-7 w-auto" />
      <LogoWordmark className="h-[11px] w-auto" />
    </span>
  );
}
