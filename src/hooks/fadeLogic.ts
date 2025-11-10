export function getFadeLevel(lastOpened: number): number {
  const hours = (Date.now() - lastOpened) / (1000 * 60 * 60);
  if (hours < 24) return 1; // fresh
  if (hours < 72) return 0.8; // slightly faded
  if (hours < 168) return 0.6; // dim
  if (hours < 720) return 0.4; // ghostly
  return 0.2; // almost gone
}
