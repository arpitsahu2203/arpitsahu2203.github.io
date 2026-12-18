import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], summary, label[for], input[type="checkbox"], input[type="radio"]';

export function BlueprintCursor() {
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    evaluate();
    finePointer.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);
    return () => {
      finePointer.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ringRef.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = 0;

    const syncStateAttributes = () => {
      el.dataset.visible = visible ? "true" : "false";
      el.dataset.interactive = isInteractive ? "true" : "false";
      el.dataset.pressed = isPressed ? "true" : "false";
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
      const target = e.target;
      isInteractive = Boolean(target?.closest?.(INTERACTIVE_SELECTOR));
      syncStateAttributes();
    };

    const onPointerDown = () => {
      isPressed = true;
      syncStateAttributes();
    };

    const onPointerUp = () => {
      isPressed = false;
      syncStateAttributes();
    };

    const onPointerLeave = () => {
      visible = false;
      syncStateAttributes();
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener(
        "mouseleave",
        onPointerLeave,
      );
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-visible="false"
      data-interactive="false"
      data-pressed="false"
      className="blueprint-cursor-ring"
    >
      <span className="blueprint-cursor-reticle" />
    </div>
  );
}
