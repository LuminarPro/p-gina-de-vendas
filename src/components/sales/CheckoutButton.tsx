import { Button } from "@/components/ui/button";

type CheckoutButtonProps = {
  href: string | null;
  label: string;
  tone?: "coral" | "navy";
  className?: string;
};

const toneClasses = {
  coral: "bg-[#D77B69] text-[#20384B] hover:bg-[#C96A57]",
  navy: "bg-[#20384B] text-[#FFFDF8] hover:bg-[#2B4A61]",
};

export function CheckoutButton({
  href,
  label,
  tone = "coral",
  className: extraClassName,
}: CheckoutButtonProps) {
  const className = `h-12 w-full rounded-full px-6 text-base font-semibold shadow-none ${toneClasses[tone]} ${extraClassName ?? ""}`;

  if (!href) {
    return (
      <Button type="button" disabled className={className} aria-disabled="true">
        {label}
      </Button>
    );
  }

  return (
    <Button asChild className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    </Button>
  );
}
