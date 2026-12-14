import {
  Check,
  CreditCard,
  Mail,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";

import { CHECKOUT_LINKS } from "@/config/sales";
import { UrgencyBar } from "@/components/sales/UrgencyBar";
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
    name: "PLANO BÁSICO",
    price: "R$ 17,90",
    eyebrow: null as string | null,
    intro: "Você recebe:" as string | null,
    badge: null as string | null,
    items: [
      "15 recursos terapêuticos prontos em PDF",
      "15 guias individuais de aplicação",
      "Acesso imediato no e-mail após a compra",
    ],
    label: "QUERO O PLANO BÁSICO",
    highlight: false,
    image: null as string | null,
  },
  {
    key: "completo" as const,
    name: "PLANO COMPLETO",
    price: "R$ 27,90",
    eyebrow: "MAIS ESCOLHIDO · ACESSO COMPLETO" as string | null,
    intro: null as string | null,
    badge: "⚡ QUASE 3x MAIS RECURSOS + 6 BÔNUS" as string | null,
    items: [
      "Todos os 40 recursos terapêuticos (5 frentes do TOD)",
      "Todos os 40 guias profissionais de aplicação",
      "Biblioteca digital com filtros (frente, idade e situação)",
      "Jogo Interativo \"Desafio Freio Rápido\" (direto na tela)",
      "Bônus 1 e 2: Kit Plano B + Planejamento de Sessões",
      "Bônus 3 e 4: Mapa das Conquistas + Kit Devolutivas",
      "Bônus 5: Kit Da Sessão para Casa (apoio familiar)",
      "Pronto para imprimir ou usar no atendimento online",
    ],
    label: "QUERO O PLANO COMPLETO",
    highlight: true,
    image: "/uploads/mxnrmp9n-0.jpg" as string | null,
  },
];

const accessSteps = [
  {
    step: "Passo 1",
    title: "Compra confirmada",
    text: "Assim que o pagamento for aprovado (na hora no Pix ou Cartão), seu acesso é liberado.",
    icon: CreditCard,
    bg: "#D6EBF6",
  },
  {
    step: "Passo 2",
    title: "E-mail com o link",
    text: "Você recebe no e-mail cadastrado as instruções e o link direto para entrar na biblioteca com o mesmo e-mail da compra.",
    icon: Mail,
    bg: "#DDF0DF",
  },
  {
    step: "Passo 3",
    title: "Pronto para a sessão",
    text: "Acesse do computador, tablet ou celular para baixar os PDFs e imprimir, ou abrir os recursos e o jogo interativo direto na tela.",
    icon: MonitorSmartphone,
    bg: "#FCEBC0",
  },
];

const faqs = [
  {
    q: "Isto é um curso ou um e-book teórico?",
    a: "Não. É uma caixa de ferramentas práticas prontas para usar em sessão. Em vez de horas de teoria ou aulas gravadas, você recebe jogos, baralhos, atividades e recursos visuais organizados por objetivo e faixa etária, acompanhados de guias rápidos de aplicação.",
  },
  {
    q: "Para quem é?",
    a: "Para psicólogas infantis e profissionais que atendem crianças de 4 a 12 anos com TOD (Transtorno Opositivo-Desafiador), tanto no consultório presencial quanto no atendimento online, e precisam de materiais práticos para lidar com frustração, raiva, oposição, impulsividade e vínculo.",
  },
  {
    q: "Qual é a diferença entre o Plano Básico e o Plano Completo?",
    a: "O Plano Básico (R$ 17,90) é uma versão inicial com 15 recursos e 15 guias individuais para testar o formato. Já o Plano Completo (R$ 27,90) entrega a biblioteca inteira com todos os 40 recursos nas 5 frentes, 40 guias profissionais, versão para usar na tela sem impressora e 6 bônus exclusivos — incluindo o Plano B, Planejamento de Sessões, Mapa das Pequenas Conquistas, Devolutivas, Sessão para Casa e o jogo interativo digital Desafio Freio Rápido.",
  },
  {
    q: "Preciso imprimir tudo para conseguir usar?",
    a: "Não. Todos os materiais vêm prontos em PDF para imprimir quando quiser usar na mesa do consultório, mas você também conta com recursos pensados para abrir direto na tela do tablet, notebook ou celular - ideal para atendimentos online ou quando a criança recusa atividades no papel.",
  },
  {
    q: "Por quanto tempo tenho acesso e como recebo?",
    a: "O acesso é enviado para o seu e-mail imediatamente após a confirmação da compra. Você entra na biblioteca usando o mesmo e-mail informado no checkout e pode usar a plataforma com calma no seu dia a dia clínico.",
  },
];

export function SalesPage() {
  const pendingCheckout = !CHECKOUT_LINKS.basico || !CHECKOUT_LINKS.completo;

  return (
    <main className="min-h-screen bg-[#F7F4EC] font-sans text-[#20384B]">
      <UrgencyBar />
      {/* Hero */}
      <section className="px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#B65E4B]">
            Biblioteca profissional para psicólogos
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">
            <span className="text-[#D77B69]">40</span> recursos, <span className="text-[#D77B69]">40</span> guias e um <span className="text-[#D77B69]">jogo</span> digital para conduzir atendimentos com crianças com TOD.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#20384B]/80 md:text-lg">
            Organizados em 5 frentes de intervenção para crianças de 4 a 12 anos - prontos para imprimir ou usar direto na tela conforme o objetivo de cada sessão.
          </p>
          <div className="mx-auto mt-8 max-w-xs">
            <Button
              asChild
              className="h-12 w-full rounded-full bg-[#D77B69] px-6 text-base font-semibold text-[#20384B] shadow-none hover:bg-[#C96A57]"
            >
              <a href="#planos">Ver os planos</a>
            </Button>
          </div>
          <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-3xl border border-[#20384B]/10 bg-[#FFFDF8] shadow-sm">
            <img
              src="/uploads/mxnw472y-0.jpg"
              alt="Mockup da Caixa de Ferramentas Terapêuticas TOD com livro, cartas de emoção e tablet"
              loading="eager"
              className="h-auto w-full object-cover"
            />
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
                className={`relative flex flex-col rounded-2xl border p-6 md:p-8 ${
                  plan.highlight
                    ? "border-[#D77B69] bg-[#F7F4EC] shadow-sm"
                    : "border-[#20384B]/10 bg-[#FFFDF8]"
                }`}
              >
                {plan.eyebrow && (
                  <div className="absolute left-1/2 top-0 z-10 w-max max-w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-[#20384B] px-5 py-2 text-center text-[11px] font-bold uppercase leading-snug tracking-widest text-[#FFFDF8] shadow-md md:text-xs">
                    <span className="block">O mais escolhido</span>
                    <span className="block">Acesso completo</span>
                  </div>
                )}
                {plan.image && (
                  <img
                    src={plan.image}
                    alt="Caixa de Ferramentas Terapêuticas TOD com os kits do Plano Completo"
                    loading="lazy"
                    className="mx-auto mb-6 h-72 w-auto max-w-full rounded-xl object-contain md:h-80"
                  />
                )}
                {plan.badge && (
                  <p className="-mt-2 mb-6 self-center rounded-full bg-[#D77B69] px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wide text-[#20384B]">
                    {plan.badge}
                  </p>
                )}
                <h3 className="font-serif text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-4 text-4xl font-bold">{plan.price}</p>
                {plan.intro && (
                  <p className="mt-6 text-sm font-semibold text-[#20384B]/80">{plan.intro}</p>
                )}
                <ul className={`${plan.intro ? "mt-3" : "mt-6"} space-y-3`}>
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
                    className={plan.highlight ? "animate-plan-pulse" : undefined}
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
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <div className="mx-auto flex size-48 flex-col items-center justify-center rounded-full border-[6px] border-[#D77B69] bg-[#20384B] text-center text-[#FFFDF8] shadow-sm md:size-56">
            <ShieldCheck className="size-10 text-[#D77B69]" aria-hidden="true" />
            <span className="mt-2 font-serif text-2xl font-semibold leading-none">Garantia</span>
            <span className="mt-1 text-sm font-semibold uppercase tracking-widest">7 dias</span>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
              GARANTIA DE 7 DIAS ZERO RISCO PRA VOCÊ
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#20384B]/80 md:text-lg">
              Isso significa que, a qualquer momento dentro de 7 dias, se você achar que:
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "o material não faz sentido para sua prática",
                "os recursos não atendem sua necessidade",
                "ou simplesmente não quiser continuar",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base">
                  <Check className="mt-1 size-4 shrink-0 text-[#D77B69]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-relaxed text-[#20384B]/80 md:text-lg">
              Você pode solicitar o reembolso direto pela plataforma ou suporte. Sem complicação, sem burocracia. O risco fica todo do nosso lado.
            </p>
          </div>
        </div>
      </section>

      {/* Acesso */}
      <section className="px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Como funciona o acesso
          </h2>
          <div className="mt-10 flex flex-col gap-4">
            {accessSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-5 rounded-2xl border border-[#20384B]/10 bg-[#FFFDF8] p-6 sm:flex-row sm:items-center md:p-8"
                >
                  <div
                    className="flex size-20 shrink-0 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: item.bg }}
                  >
                    <Icon className="size-9 text-[#20384B]" strokeWidth={1.25} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#B65E4B]">
                      {item.step} · {item.title}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-[#20384B]/80">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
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
