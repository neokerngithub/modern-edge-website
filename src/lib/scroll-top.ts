export function shouldShowScrollTop(scrollY: number, documentHeight: number, viewportHeight: number) {
  const scrollableHeight = documentHeight - viewportHeight;
  return scrollableHeight > 0 && scrollY >= scrollableHeight / 3;
}