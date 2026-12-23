import type { HTMLAttributes } from "react";

type SkeletonVariant =
  | "text"
  | "title"
  | "avatar"
  | "thumbnail"
  | "card"
  | "table-row";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  count?: number;
  width?: string;
  height?: string;
  rounded?: string;
}

const variantStyles: Record<SkeletonVariant, string> = {
  text: "h-3 rounded-md",
  title: "h-6 rounded-lg",
  avatar: "h-11 w-11 rounded-full",
  thumbnail: "aspect-video w-full rounded-xl",
  card: "min-h-32 rounded-2xl",
  "table-row": "h-12 rounded-lg",
};

export function Skeleton({
  variant = "text",
  count = 1,
  width,
  height,
  rounded,
  className = "",
  ...props
}: SkeletonProps) {
  return (
    <>
      {Array.from({ length: Math.max(0, count) }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className={[
            "animate-pulse bg-gradient-to-r from-slate-100 via-slate-200/80 to-slate-100",
            "bg-[length:200%_100%]",
            variantStyles[variant],
            className,
          ].join(" ")}
          style={{
            width,
            height,
            borderRadius: rounded,
            animationDuration: "1.6s",
          }}
          {...props}
        />
      ))}
    </>
  );
}
