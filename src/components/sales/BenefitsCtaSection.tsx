import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";

const benefits = [
  "Ganhe agilidade sem passar horas montando atividades do zero",
  "Engaje as crianças com materiais visuais e lúdicos",
  "Conduza sessões presenciais ou online com guias objetivos à mão",
];

export function BenefitsCtaSection() {
  return (
    <section className="bg-[#F7F4EC] px-5 pb-16 pt-4 md:px-10 md:pb-20 md:pt-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#20384B]/10 bg-[#FFFDF8] px-6 pb-10 pt-6 text-center shadow-sm md:px-12 md:pb-14 md:pt-8">
        <h2 className="font-serif text-2xl font-semibold leading-tight text-[#20384B] md:text-3xl">
          Pronto para usar na sua rotina clínica
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#4A5D6E] md:text-lg">
          Aplique os recursos nas suas sessões com crianças de 4 a 12 anos com mais praticidade:
        </p>

        <ul className="mx-auto mt-8 max-w-xl space-y-4 text-left">
          {benefits.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-[#20384B]">
              <Check className="mt-1 size-5 shrink-0 text-[#D77B69]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 max-w-sm">
          <Button
            asChild
            className="btn-shimmer h-12 w-full rounded-full bg-[#22855A] px-6 text-base font-semibold text-white shadow-none hover:bg-[#1B6E49]"
          >
            <a
              href="#planos"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("plano-completo")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              QUERO COMEÇAR AGORA
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
