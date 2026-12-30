/**
 * Captura de un producto.
 *
 * Se sirve en dos tamaños desde `public/proyectos`. Todas miden 16:10; el
 * ancho y el alto van declarados para que la página no salte al cargarlas.
 * `priority` es solo para la primera imagen que se ve al entrar.
 */
export function Shot({ file, alt, sizes, priority = false, className = '' }) {
  return (
    <img
      src={`/proyectos/${file}-1600.webp`}
      srcSet={`/proyectos/${file}-800.webp 800w, /proyectos/${file}-1600.webp 1600w`}
      sizes={sizes}
      width={1600}
      height={1000}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority && { fetchpriority: 'high' })}
      className={`block h-auto w-full rounded-xl border border-rule bg-mist ${className}`}
    />
  );
}
