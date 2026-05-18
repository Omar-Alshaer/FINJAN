import Image from "next/image";

type LogoVariant = "full" | "icon";
type LogoSize = "sm" | "md" | "lg" | "xl";

const logoConfig = {
  full: {
    src: "/logo/LOGO.png",
    alt: "Finjan logo",
    width: 572,
    height: 196
  },
  icon: {
    src: "/logo/ICON.png",
    alt: "Finjan icon",
    width: 512,
    height: 512
  }
} satisfies Record<LogoVariant, { src: string; alt: string; width: number; height: number }>;

const sizeClasses = {
  full: {
    sm: "h-10 w-[116px]",
    md: "h-12 w-[145px]",
    lg: "h-16 w-[190px]",
    xl: "h-24 w-[240px]"
  },
  icon: {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-11 w-11",
    xl: "h-14 w-14"
  }
} satisfies Record<LogoVariant, Record<LogoSize, string>>;

export function Logo({
  variant = "full",
  size = "md",
  className,
  priority = false
}: {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}) {
  const logo = logoConfig[variant];

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={`object-contain ${sizeClasses[variant][size]} ${className ?? ""}`}
    />
  );
}
