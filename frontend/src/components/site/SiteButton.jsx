/**
 * Botón del sitio público.
 *
 * Aquí el violeta es accent-700, no el 500 de la marca: con texto blanco da
 * 7,1:1, mientras que sobre el 500 se queda en 3,96:1.
 */
const SIZES = {
  md: 'min-h-[48px] px-6 py-3 text-base',
  sm: 'min-h-[44px] px-5 py-2 text-[15px]',
};

const VARIANTS = {
  solid: 'bg-accent-700 text-white hover:bg-accent-800',
  outline: 'border border-rule-strong text-type hover:border-accent-700 hover:text-accent-700',
  light: 'bg-white text-night hover:bg-accent-300',
  outlineLight: 'border border-white/40 text-white hover:border-white',
};

export function SiteButton({
  as: Tag = 'a',
  variant = 'solid',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`inline-flex items-center justify-center rounded-lg text-center font-semibold transition-colors duration-200 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
