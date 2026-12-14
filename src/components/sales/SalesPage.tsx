import { Check, ShieldCheck } from "lucide-react";

import { CHECKOUT_LINKS } from "@/config/sales";
import { bonusAssets } from "@/data/bonus-assets";
import { CheckoutButton } from "@/components/sales/CheckoutButton";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const steps = [
  {
    title: "Selecionar",
    text: "Escolha recursos pela frente terapêutica e pelo objetivo da sessão.",
  },
  {
    title: "Encontrar",
    text: "Localize materiais por idade, situação e objetivo.",
  },
  {
    title: "Adaptar",
    text: "Ajuste um recurso quando uma atividade não se encaixa no caso.",
  },
  {
    title: "Utilizar",
    text: "Prepare sessões com mais praticidade e tenha alternativas disponíveis.",
  },
];

const plans = [
  {
    key: "basico" as const,
    name: "Básico",
    price: "R$ 17,90",
    items: ["15 recursos", "15 guias"],
    label: "Quero o Básico",
    highlight: false,
    image: null as string | null,
  },
  {
    key: "completo" as const,
    name: "Completo",
    price: "R$ 27,90",
    items: [
      "40 recursos",
      "40 guias",
      "Biblioteca interativa",
      "Seis bônus",
    ],
    label: "Quero o Completo",
    highlight: true,
    image: "/uploads/mxnrmp9n-0.jpg" as string | null,
  },
];

const faqs = [
  {
    q: "Isto é um curso ou um e-book teórico?",
    a: "Não. A Caixa de Ferramentas é uma biblioteca profissional de recursos. Não é curso, e-book teórico nem formação profissional.",
  },
  {
    q: "Para quem é?",
    a: "Para psicólogos que atendem crianças de 4 a 12 anos com TOD, com ou sem comorbidades, independentemente do tempo de experiência. Estudantes e estagiários em prática supervisionada são público secundário.",
  },
  {
    q: "Qual é a diferença entre os planos?",
    a: "O Básico tem 15 recursos e 15 guias. O Completo tem 40 recursos e 40 guias, biblioteca interativa e seis bônus.",
  },
];

export function SalesPage() {
  const pendingCheckout = !CHECKOUT_LINKS.basico || !CHECKOUT_LINKS.completo;

  return (
    <main className="min-h-screen bg-[#F7F4EC] font-sans text-[#20384B]">
      {/* Hero */}
      <section className="px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#B65E4B]">
            Biblioteca profissional para psicólogos
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">
            Caixa de Ferramentas Terapêuticas TOD
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#20384B]/80 md:text-lg">
            Uma biblioteca profissional de recursos para psicólogos que atendem crianças de 4 a 12
            anos com TOD. Encontre, selecione e adapte materiais por idade, situação e objetivo, com
            mais praticidade.
          </p>
          <div className="mx-auto mt-8 max-w-xs">
            <Button
              asChild
              className="h-12 w-full rounded-full bg-[#D77B69] px-6 text-base font-semibold text-[#20384B] shadow-none hover:bg-[#C96A57]"
            >
              <a href="#planos">Ver os planos</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Dificuldade */}
      <section className="bg-[#FFFDF8] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Procurar, selecionar e adaptar materiais toma tempo
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#20384B]/80 md:text-lg">
            A profissional perde tempo procurando e criando materiais, sente falta de opções
            específicas para TOD e precisa adaptar recursos quando uma atividade não se encaixa.
          </p>
        </div>
      </section>

      {/* Como organiza */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Como a biblioteca organiza a busca e o uso
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-[#20384B]/10 bg-[#FFFDF8] p-6"
              >
                <span className="font-serif text-2xl text-[#B65E4B]">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#20384B]/80">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="scroll-mt-6 bg-[#FFFDF8] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Escolha seu plano
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.key}
                className={`flex flex-col rounded-2xl border p-6 md:p-8 ${
                  plan.highlight
                    ? "border-[#D77B69] bg-[#F7F4EC] shadow-sm"
                    : "border-[#20384B]/10 bg-[#FFFDF8]"
                }`}
              >
                {plan.image && (
                  <img
                    src={plan.image}
                    alt="Caixa de Ferramentas Terapêuticas TOD com os kits do Plano Completo"
                    loading="lazy"
                    className="mx-auto mb-6 h-72 w-auto max-w-full rounded-xl object-contain md:h-80"
                  />
                )}
                <h3 className="font-serif text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-4 text-4xl font-bold">{plan.price}</p>
                <ul className="mt-6 space-y-3">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm md:text-base">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#B65E4B]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-1 flex-col justify-end gap-3">
                  <CheckoutButton
                    href={CHECKOUT_LINKS[plan.key]}
                    label={plan.label}
                    tone={plan.highlight ? "coral" : "navy"}
                  />
                  {!CHECKOUT_LINKS[plan.key] && (
                    <p className="text-center text-xs text-[#20384B]/60">
                      Destino de compra em revisão.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Bônus do Plano Completo
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bonusAssets.map((bonus) => (
              <article
                key={bonus.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#20384B]/10 bg-[#FFFDF8]"
              >
                <div className="flex items-center justify-center bg-[#F7F4EC] p-4">
                  <img
                    src={bonus.src}
                    alt={bonus.alt}
                    loading="lazy"
                    className="h-auto w-full max-w-[220px] object-contain"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#B65E4B]">
                    {bonus.badge}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">{bonus.title}</h3>
                  <p className="mt-2 text-sm text-[#20384B]/80">{bonus.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="bg-[#FFFDF8] px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <ShieldCheck className="size-10 text-[#B65E4B]" aria-hidden="true" />
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Garantia de sete dias
          </h2>
        </div>
      </section>

      {/* Acesso */}
      <section className="px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Como funciona o acesso
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#20384B]/80">
            As instruções de acesso são enviadas após a confirmação da compra.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FFFDF8] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Perguntas frequentes
          </h2>
          <Accordion type="single" collapsible className="mt-8 w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`faq-${index}`} className="border-[#20384B]/10">
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-[#20384B]/80">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Fechamento */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Amplie e organize seu repertório de recursos TOD
          </h2>
          <div className="mx-auto mt-8 max-w-xs">
            <Button
              asChild
              className="h-12 w-full rounded-full bg-[#D77B69] px-6 text-base font-semibold text-[#20384B] shadow-none hover:bg-[#C96A57]"
            >
              <a href="#planos">Ver os planos</a>
            </Button>
          </div>
          {pendingCheckout && (
            <p className="mt-6 text-xs text-[#20384B]/60">
              Links de checkout pendentes de revisão em src/config/sales.ts.
            </p>
          )}
        </div>
      </section>

      <footer className="border-t border-[#20384B]/10 px-5 py-8 text-center text-sm text-[#20384B]/70">
        Caixa de Ferramentas Terapêuticas TOD
      </footer>
    </main>
  );
}
