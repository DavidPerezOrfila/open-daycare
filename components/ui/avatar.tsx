import type { CSSProperties, ReactNode } from "react";

interface AvatarProps {
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children: ReactNode;
}

export function Avatar({
  className = "size-11 text-[17px]",
  style,
  children,
}: AvatarProps) {
  return (
    <div
      style={style}
      className={`flex shrink-0 items-center justify-center rounded-full font-display font-semibold ${className}`}
    >
      {children}
    </div>
  );
}
