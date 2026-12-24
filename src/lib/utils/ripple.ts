/**
 * Spawn a press ripple at the pointer position inside `host`.
 * The host needs `position: relative`, `overflow: hidden` and `isolation: isolate`.
 * Keyboard activation never ripples; focus rings handle that feedback.
 */
export function spawnRipple(event: { clientX: number; clientY: number }, host: HTMLElement) {
  const rect = host.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.2;
  const ripple = document.createElement("span");
  ripple.className = "nx-ripple";
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  host.appendChild(ripple);
  const remove = () => ripple.remove();
  ripple.addEventListener("animationend", remove, { once: true });
  window.setTimeout(remove, 1000);
}
