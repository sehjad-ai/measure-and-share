export function stopStream(stream: MediaStream | null): void {
  stream?.getTracks().forEach((track) => track.stop());
}

export function revokeImage(image: { url: string } | null): void {
  if (image) URL.revokeObjectURL(image.url);
}
