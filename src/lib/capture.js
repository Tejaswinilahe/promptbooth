export function capturePhoto(video, quality = 0.9) {
  const targetRatio = 3 / 4
  const vw = video.videoWidth
  const vh = video.videoHeight

  // Crop the centre of the video to a 3:4 portrait shape
  let sw = vw
  let sh = vh
  if (vw / vh > targetRatio) sw = vh * targetRatio
  else sh = vw / targetRatio
  const sx = (vw - sw) / 2
  const sy = (vh - sh) / 2

  const canvas = document.createElement('canvas')
  canvas.width = 720
  canvas.height = Math.round(720 / targetRatio)
  const ctx = canvas.getContext('2d')

  // Mirror, so the photo matches what you saw in the preview
  ctx.translate(canvas.width, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height)

  return canvas.toDataURL('image/jpeg', quality)
}