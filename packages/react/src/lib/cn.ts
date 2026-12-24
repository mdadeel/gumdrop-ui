export type ClassValue = string | false | null | undefined;
export type StaticClass<T extends string = string> = T;

/**
 * Joins class names, skipping falsy values.
 * Kept tiny on purpose: components own their class lists, so no merge step is needed.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}

export const cx = cn;
