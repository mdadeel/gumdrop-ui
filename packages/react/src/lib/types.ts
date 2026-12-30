import type { ComponentPropsWithoutRef, ElementType } from "react";

/**
 * Base UI props with a plain-string className. Base UI also accepts a function
 * of state there; components merge their own classes, so only strings are allowed.
 * @internal
 */
export type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};
