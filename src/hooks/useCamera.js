import { useCallback, useEffect, useRef, useState } from 'react'

function messageFor(err) {
  if (err.name === 'NotAllowedError')
    return 'Camera access is blocked. Allow the camera in your browser, then try again.'
  if (err.name === 'NotFoundError')
    return 'No camera found on this device.'
  if (err.name === 'NotReadableError')
    return 'Your camera is being used by another app. Close it and try again.'
  return 'Could not start the camera. Please try again.'
}

export function useCamera() {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | starting | ready | error
  const [error, setError] = useState('')

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }, [])

  const start = useCallback(async () => {
    setStatus('starting')
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setStatus('ready')
    } catch (err) {
      setStatus('error')
      setError(messageFor(err))
    }
  }, [])

  // Turn the camera off when the page using it goes away
  useEffect(() => stop, [stop])

  return { videoRef, status, error, start, stop }
}