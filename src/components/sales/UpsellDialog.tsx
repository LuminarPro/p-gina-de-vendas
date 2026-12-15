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
  "Todos os 40 recursos terapêuticos (5 frentes do TOD)",
  "Todos os 40 guias profissionais de aplicação",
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
      <DialogContent className="max-w-md rounded-3xl border-[#E6DFD3] bg-[#FFFDF8] p-6 text-[#20384B] md:p-8">
        <DialogHeader className="text-center">
          <span className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#D77B69] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#20384B]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Oferta especial de hoje
          </span>
          <DialogTitle className="mt-3 font-serif text-2xl font-semibold leading-tight text-[#20384B]">
            Espere! Leve o Plano Completo com desconto
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-[#4A5D6E]">
            Antes de escolher o básico, veja o que você ganha a mais por um valor promocional.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-[#4A5D6E] line-through">De R$ 27,90</span>
          <span className="text-4xl font-bold text-[#20384B]">R$ 22,90</span>
          <span className="text-sm font-semibold text-[#4A5D6E]">à vista no Pix</span>
        </div>

        <ul className="space-y-3">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#20384B]">
              <Check className="mt-0.5 size-4 shrink-0 text-[#D77B69]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-3">
          <Button
            asChild
            className="h-12 w-full rounded-full bg-[#D77B69] px-6 text-base font-semibold text-[#20384B] shadow-none hover:bg-[#C96A57]"
          >
            <a href={PROMO_CHECKOUT_URL} target="_blank" rel="noopener noreferrer">
              QUERO O PLANO COMPLETO COM DESCONTO
            </a>
          </Button>
          {CHECKOUT_LINKS.basico && (
            <a
              href={CHECKOUT_LINKS.basico}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-medium text-[#4A5D6E] underline-offset-4 hover:underline"
            >
              Continuar com o Plano Básico
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
