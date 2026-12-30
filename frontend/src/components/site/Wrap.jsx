/** Ancho de página del sitio público. */
export function Wrap({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</Tag>
  );
}
