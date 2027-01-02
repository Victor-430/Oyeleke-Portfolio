let activeFrame = 0;
let stopListeners: (() => void) | null = null;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function cancelSmoothScroll() {
  if (activeFrame) {
    cancelAnimationFrame(activeFrame);
    activeFrame = 0;
  }
  if (stopListeners) {
    stopListeners();
    stopListeners = null;
  }
}

export function smoothScrollToId(
  id: string,
  options: { offset?: number; reducedMotion?: boolean } = {},
) {
  const { offset = 76, reducedMotion = false } = options;
  const target = document.getElementById(id);
  if (!target) return false;

  cancelSmoothScroll();

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const rawTargetY =
    target.getBoundingClientRect().top + window.scrollY - offset;
  const targetY = Math.min(maxScroll, Math.max(0, rawTargetY));

  if (reducedMotion) {
    window.scrollTo(0, targetY);
    return true;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return true;

  const duration = Math.min(1050, Math.max(550, Math.abs(distance) * 0.45));
  const startTime = performance.now();

  const cancel = () => cancelSmoothScroll();
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("keydown", cancel, { passive: true });
  stopListeners = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("keydown", cancel);
  };

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      activeFrame = requestAnimationFrame(step);
    } else {
      cancelSmoothScroll();
    }
  };

  activeFrame = requestAnimationFrame(step);
  return true;
}
