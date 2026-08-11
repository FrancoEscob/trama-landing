import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "label-ui inline-flex items-center border-hard px-2.5 py-1 text-[0.65rem] leading-none",
  {
    variants: {
      variant: {
        default: "bg-section text-ink",
        pink: "bg-pink text-ink",
        green: "bg-green text-ink",
        yellow: "bg-yellow text-ink",
        outline: "bg-canvas text-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
