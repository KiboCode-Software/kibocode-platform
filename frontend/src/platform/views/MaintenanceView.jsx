import { Button } from '../../components/ui/Button.jsx';
import { routes } from '../../config/site.config.js';

/** Lo que ve quien entra a la plataforma mientras el backend no está activo. */
export function MaintenanceView({ onRetry }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink-950 px-6 py-16">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <img
          src="/logo-mark.svg"
          alt="KiboCode"
          width={56}
          height={56}
          className="mb-10 h-14 w-14"
        />

        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent-300">En mantenimiento</p>
        <h1 className="text-2xl font-semibold text-silver-100 sm:text-3xl">
          La plataforma no está disponible por ahora.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-silver-400">
          Estamos trabajando en ella. Vuelve a intentarlo más tarde.
        </p>

        <div className="mt-10 flex w-full flex-col gap-4 sm:flex-row sm:justify-center">
          <Button type="button" onClick={onRetry}>
            Reintentar
          </Button>
          <Button as="a" href={routes.home} variant="outline">
            Volver al inicio
          </Button>
        </div>
      </div>
    </main>
  );
}
