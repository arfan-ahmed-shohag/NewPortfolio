import type { ComponentPropsWithoutRef, ElementType } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/**
 * Site-wide layout wrapper: content never exceeds 1440px and keeps 20px of space on
 * the left and right. Between lg and 2xl the padding grows to 72px so the fixed
 * social rail never covers content. Use it inside every section and the navbar.
 */
export default function Container<T extends ElementType = "div">({
  as,
  className = "",
  ...props
}: ContainerProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={`relative mx-auto w-full max-w-[1440px] px-5 lg:max-2xl:px-[72px] ${className}`}
      {...props}
    />
  );
}
