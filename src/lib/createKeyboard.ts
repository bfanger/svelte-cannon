const pressed = new Map<string, true>();
if (typeof window !== "undefined") {
  window.addEventListener("keydown", (e) => pressed.set(e.key, true));
  window.addEventListener("keyup", (e) => pressed.delete(e.key));
}

const dpad = {
  up: ["ArrowUp", "w"],
  down: ["ArrowDown", "s"],
  left: ["ArrowLeft", "a"],
  right: ["ArrowRight", "d"],
} satisfies Record<string, string[]>;

/**
 * Read the pressed state of the keys.
 */
export function createKeyboard(): Record<keyof typeof dpad, boolean>;
export function createKeyboard<T extends string>(
  config: Record<T, string | string[]>,
): Record<T, boolean>;
export function createKeyboard(config?: Record<string, string | string[]>) {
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
