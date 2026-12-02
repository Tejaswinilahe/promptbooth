import { useState } from 'react'
import { useCamera } from './hooks/useCamera'
import { capturePhoto } from './lib/capture'

const SHOTS = 4
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export default function App() {
  const { videoRef, status, error, start } = useCamera()
  const [timer, setTimer] = useState(3)
  const [count, setCount] = useState(0)
  const [flash, setFlash] = useState(false)
  const [shooting, setShooting] = useState(false)
  const [shotNumber, setShotNumber] = useState(0)
  const [photos, setPhotos] = useState([])

  async function takePhotos() {
    setPhotos([])
    setShooting(true)
    for (let i = 0; i < SHOTS; i++) {
      setShotNumber(i + 1)
      for (let n = timer; n > 0; n--) {
        setCount(n)
        await wait(1000)
      }
      setCount(0)
      setFlash(true)
      const shot = capturePhoto(videoRef.current)
      setPhotos((prev) => [...prev, shot])
      await wait(150)
      setFlash(false)
      await wait(700)
    }
    setShooting(false)
  }

  return (
    <main className="min-h-screen bg-cream text-ink flex flex-col items-center gap-5 p-6">
      <h1 className="text-3xl font-bold">Camera test</h1>

      <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl bg-ink">
        <video
          ref={videoRef}
          playsInline
          muted
          className="h-full w-full -scale-x-100 object-cover"
        />
        {count > 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-9xl font-bold text-white drop-shadow-lg">
            {count}
          </div>
        )}
        <div
          className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-150 ${
            flash ? 'opacity-100' : 'opacity-0'
          }`}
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

      {status === 'ready' && (
        <>
          <div className="flex items-center gap-2">
            <span>timer:</span>
            {[3, 5, 10].map((t) => (
              <button
                key={t}
                onClick={() => setTimer(t)}
                disabled={shooting}
                className={`rounded-full px-4 py-1 ${
                  timer === t ? 'bg-ink text-cream' : 'bg-silver/40'
                }`}
              >
                {t}s
              </button>
            ))}
          </div>

          <button
            onClick={takePhotos}
            disabled={shooting}
            className="rounded-full bg-brick px-6 py-3 text-white disabled:opacity-50"
          >
            {shooting
              ? `photo ${shotNumber} of ${SHOTS}`
              : photos.length
                ? 'retake all 4'
                : 'take 4 photos'}
          </button>
        </>
      )}

      {error && <p className="max-w-sm text-center text-brick">{error}</p>}

      {photos.length > 0 && (
        <div className="grid w-full max-w-sm grid-cols-4 gap-2">
          {photos.map((src, i) => (
            <img key={i} src={src} alt={`photo ${i + 1}`} className="rounded-lg" />
          ))}
        </div>
      )}
    </main>
  )
}