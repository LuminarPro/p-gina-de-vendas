import { Check, Sparkles } from "lucide-react";

import { CHECKOUT_LINKS } from "@/config/sales";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PROMO_CHECKOUT_URL = "https://pay.wiapy.com/tNlJlEtvWQU";

const highlights = [
  "Todas as 40 ferramentas clínicas (5 frentes do TOD)",
  "Todos os 40 roteiros profissionais de aplicação",
  "6 bônus exclusivos, incluindo o jogo Desafio Freio Rápido",
  "Versão para usar direto na tela, sem impressora",
];

type UpsellDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UpsellDialog({ open, onOpenChange }: UpsellDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-24px)] max-w-[360px] mx-auto rounded-2xl border-[#E6DFD3] bg-[#FFFDF8] p-5 text-[#20384B]">
        <DialogHeader className="text-center">
          <span className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#D77B69] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#20384B]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Oferta especial de hoje
          </span>
          <DialogTitle className="mt-3 font-serif text-2xl font-semibold leading-tight text-[#20384B]">
            Espere! Leve o Plano Completo com desconto
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-[#4A5D6E]">
            Por apenas{" "}
            <span className="mx-0.5 inline-block rounded-md bg-[#22855A] px-2 py-0.5 font-bold text-white shadow-sm">
              R$ 5,00
            </span>{" "}
            a mais que o Plano Básico, você desbloqueia tudo:
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-[#4A5D6E] line-through">De R$ 27,90</span>
          <span className="text-4xl font-bold text-[#20384B]">R$ 22,90</span>
          <span className="text-sm font-semibold text-[#4A5D6E]">pagamento único</span>
        </div>

        <ul className="w-full space-y-2 text-left text-xs">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed text-[#20384B]">
              <Check className="mt-0.5 size-4 shrink-0 text-[#D77B69]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex w-full flex-col items-center gap-3">
          <Button
            asChild
            className="h-auto w-full whitespace-normal rounded-full bg-[#D77B69] px-6 py-3.5 text-sm font-bold leading-tight text-[#20384B] shadow-none hover:bg-[#C96A57]"
          >
            <a href={PROMO_CHECKOUT_URL} target="_blank" rel="noopener noreferrer">
              QUERO O COMPLETO POR R$ 22,90
            </a>
          </Button>
          {CHECKOUT_LINKS.basico && (
            <a
              href={CHECKOUT_LINKS.basico}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2.5 text-center text-xs font-medium text-[#4A5D6E] underline underline-offset-4 hover:text-[#20384B]"
            >
              Não, quero continuar com o Plano Básico
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
