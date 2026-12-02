
import { useCamera } from './hooks/useCamera'

export default function App() {
  const { videoRef, status, error, start } = useCamera()

  return (
    <main className="min-h-screen bg-cream text-ink flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold">Camera test</h1>

      <div className="aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl bg-ink">
        <video
          ref={videoRef}
          playsInline
          muted
          className="h-full w-full -scale-x-100 object-cover"
        />
      </div>

      {status !== 'ready' && (
        <button
          onClick={start}
          disabled={status === 'starting'}
          className="rounded-full bg-brick px-6 py-3 text-white disabled:opacity-50"
        >
          {status === 'starting' ? 'starting…' : 'turn on camera'}
        </button>
      )}

      {error && <p className="max-w-sm text-center text-brick">{error}</p>}
    </main>
  )
}