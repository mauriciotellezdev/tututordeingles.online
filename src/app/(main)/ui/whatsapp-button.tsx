import { whatsappHref } from "@/shared/seo/business";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./whatsapp-icon";

type WhatsAppButtonProps = {
  message: string;
  children: React.ReactNode;
  size?: "sm" | "lg";
  className?: string;
  onClick?: () => void;
};

export function WhatsAppButton({
  message,
  children,
  size = "lg",
  className,
  onClick,
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-wa font-heading font-extrabold tracking-wide text-primary-foreground uppercase shadow-[0_4px_0_0_rgb(0_0_0_/_0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:ring-4 focus-visible:ring-sun focus-visible:outline-none active:translate-y-0",
        size === "lg" ? "px-7 py-3.5 text-xl" : "px-4 py-2 text-base",
        className
      )}
    >
      <WhatsAppIcon className={size === "lg" ? "size-6" : "size-4"} />
      {children}
    </a>
  );
}
