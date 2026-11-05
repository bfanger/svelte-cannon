const pressed = new Map<string, true>();
if (typeof window !== "undefined") {
  window.addEventListener("keydown", (e) => pressed.set(e.key, true));
  window.addEventListener("keyup", (e) => pressed.delete(e.key));
}

type Dpad = {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
};
const dpad: Record<keyof Dpad, string[]> = {
  up: ["ArrowUp", "w"],
  down: ["ArrowDown", "s"],
  left: ["ArrowLeft", "a"],
  right: ["ArrowRight", "d"],
};
/**
 * Read the pressed state of the keys.
 */
export function buildKeyboard(): Dpad;
export function buildKeyboard<T extends string>(
  config: Record<T, string | string[]>,
): Record<T, boolean>;
export function buildKeyboard(config?: Record<string, string | string[]>) {
  const keyboard = {} as Record<string, boolean>;
  for (const [id, keys] of Object.entries(config ?? dpad)) {
    if (Array.isArray(keys)) {
      Object.defineProperty(keyboard, id, {
        get: () => keys.some((key) => pressed.has(key)),
      });
    } else {
      Object.defineProperty(keyboard, id, {
        get: () => pressed.has(keys),
      });
    }
  }
  return keyboard;
}
