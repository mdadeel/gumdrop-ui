import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps extends StaticClass<typeof BaseAvatar.Root> {
  size?: AvatarSize;
}

/**
 * Round user image with a fallback. The image loads in the background, and the
 * fallback (initials) shows until it is ready or if it fails.
 *
 * @example
 * <Avatar>
 *   <AvatarImage src={user.photo} alt={user.name} />
 *   <AvatarFallback>{initials(user.name)}</AvatarFallback>
 * </Avatar>
 */
export const Avatar = forwardRef<ComponentRef<typeof BaseAvatar.Root>, AvatarProps>(
  function Avatar({ size = "md", className, ...props }, ref) {
    return (
      <BaseAvatar.Root
        ref={ref}
        data-slot="avatar"
        data-size={size}
        className={cn("gd-avatar", `gd-avatar--${size}`, className)}
        {...props}
      />
    );
  },
);
Avatar.displayName = "Avatar";

export const AvatarImage = forwardRef<
  ComponentRef<typeof BaseAvatar.Image>,
  StaticClass<typeof BaseAvatar.Image>
>(function AvatarImage({ className, ...props }, ref) {
  return (
    <BaseAvatar.Image
      ref={ref}
      data-slot="avatar-image"
      className={cn("gd-avatar__image", className)}
      {...props}
    />
  );
});
AvatarImage.displayName = "AvatarImage";

export const AvatarFallback = forwardRef<
  ComponentRef<typeof BaseAvatar.Fallback>,
  StaticClass<typeof BaseAvatar.Fallback>
>(function AvatarFallback({ className, ...props }, ref) {
  return (
    <BaseAvatar.Fallback
      ref={ref}
      data-slot="avatar-fallback"
      className={cn("gd-avatar__fallback", className)}
      {...props}
    />
  );
});
AvatarFallback.displayName = "AvatarFallback";
