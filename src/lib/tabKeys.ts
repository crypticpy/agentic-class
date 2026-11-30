import type { KeyboardEvent } from "react";

/**
 * Arrow-key, Home and End support for a `role="tablist"` container.
 * Moves focus to the neighbouring tab and selects it, as keyboard users expect.
 */
export function onTabListKeyDown(event: KeyboardEvent<HTMLElement>) {
  const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
  if (!keys.includes(event.key)) return;

  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')
  ).filter((tab) => !tab.hasAttribute("disabled"));
  const current = tabs.indexOf(document.activeElement as HTMLElement);
  if (current === -1 || tabs.length === 0) return;

  let next = current;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    next = (current + 1) % tabs.length;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    next = (current - 1 + tabs.length) % tabs.length;
  } else if (event.key === "Home") {
    next = 0;
  } else if (event.key === "End") {
    next = tabs.length - 1;
  }

  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}
