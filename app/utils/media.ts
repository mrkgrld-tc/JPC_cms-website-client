export const isVideo = (url?: string | null): boolean => {
  return /\.(mp4|webm|ogg|mov)$/i.test(url ?? '')
}