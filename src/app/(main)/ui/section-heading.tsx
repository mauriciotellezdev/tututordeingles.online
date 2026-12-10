import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "center" | "left";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "center",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "items-center text-center" : "items-start text-left"
      )}
    >
      <p
        className={cn(
          "font-heading text-xl font-bold italic sm:text-2xl",
          dark ? "text-sun" : "text-flag"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-heading text-4xl leading-[0.95] font-black text-balance uppercase sm:text-6xl",
          dark ? "text-primary-foreground" : "text-navy"
        )}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="h-2 w-32 -skew-x-12 rounded-full bg-sun"
      />
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-lg leading-relaxed font-medium text-pretty",
            dark ? "text-primary-foreground/85" : "text-navy/75"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
