import { Fragment, Suspense, lazy, useState } from "react";

import {
  Check,
  Clock,
  CreditCard,
  Mail,
  MonitorSmartphone,
  Play,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  FolderCheck,
  SlidersVertical,
} from "lucide-react";

import { CHECKOUT_LINKS } from "@/config/sales";
import { UrgencyBar } from "@/components/sales/UrgencyBar";
import { CheckoutButton } from "@/components/sales/CheckoutButton";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const BonusSection = lazy(() =>
  import("@/components/sales/BonusSection").then((mod) => ({ default: mod.BonusSection })),
);
const DemonstrativoSection = lazy(() =>
  import("@/components/sales/DemonstrativoSection").then((mod) => ({ default: mod.DemonstrativoSection })),
);
const UpsellDialog = lazy(() =>
  import("@/components/sales/UpsellDialog").then((mod) => ({ default: mod.UpsellDialog })),
);
const BenefitsCtaSection = lazy(() =>
  import("@/components/sales/BenefitsCtaSection").then((mod) => ({ default: mod.BenefitsCtaSection })),
);

const steps = [
  {
    title: "Filtrar",
    text: "Busque por idade (4–12 anos), frente ou situação da sessão.",
    icon: Search,
    pill: "bg-[#D6E8F7]",
    num: "text-[#4A7BA6]",
    number: "01",
  },
  {
    title: "Selecionar",
    text: "Escolha o recurso pronto e consulte o guia de aplicação.",
    icon: FolderCheck,
    pill: "bg-[#F8D5D8]",
    num: "text-[#B5555E]",
    number: "02",
  },
  {
    title: "Adaptar",
    text: "Ajuste rapidamente ao ritmo e ao momento da criança.",
    icon: SlidersVertical,
    pill: "bg-[#D5EBD8]",
    num: "text-[#5E9A63]",
    number: "03",
  },
  {
    title: "Aplicar",
    text: "Imprima o PDF ou use direto na tela em sessão.",
    icon: Play,
    pill: "bg-[#FBE7B0]",
    num: "text-[#B8912F]",
    number: "04",
  },
];

const filterTerms = [
  "Palavra-chave",
  "Frente terapêutica",
  "Faixa etária (4–12 anos)",
  "Situação clínica",
  "Momento da sessão",
  "Tipo de recurso",
  "Uso na tela sem impressora",
];

const plans = [
  {
    key: "basico" as const,
    name: "PLANO BÁSICO",
    price: "R$ 17,90",
    topBadge: null as string | null,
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
    topBadge: null as string | null,
    eyebrow: null as string | null,
    intro: null as string | null,
    badge: "⚡ QUASE 3x MAIS RECURSOS + 6 BÔNUS" as string | null,
    items: [
      "Todas as 40 ferramentas clínicas (5 frentes do TOD)",
      "Todos os 40 roteiros profissionais de aplicação",
      "Biblioteca digital com filtros (frente, idade e situação)",
      "Jogo Interativo \"Desafio Freio Rápido\" (direto na tela)",
      "Bônus 1 e 2: Kit Plano B + Planejamento de Sessões",
      "Bônus 3 e 4: Mapa das Conquistas + Kit Devolutivas",
      "Bônus 5: Kit Da Sessão para Casa (apoio familiar)",
      "Pronto para imprimir ou usar no atendimento online",
    ],
    label: "QUERO O PLANO COMPLETO",
    highlight: true,
    image: "/uploads/mxnzgdmh-0.jpg" as string | null,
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
    q: "Serve para crianças de qual idade? E se o caso tiver TDAH junto ou eu atender pouco TOD?",
    a: "Os recursos são focados em crianças de 4 a 12 anos. Como as 5 frentes trabalham frustração, raiva, oposição, impulsividade e vínculo (além do Modo Sensorial Suave no jogo), você reaproveita os materiais em casos comórbidos (como TDAH) e em outros atendimentos infantis de manejo comportamental.",
  },
  {
    q: "Qual é a diferença entre o Plano Básico e o Plano Completo?",
    a: "O Plano Básico (R$ 17,90) é uma versão inicial com 15 recursos e 15 guias individuais para testar o formato. Já o Plano Completo (R$ 27,90) entrega a biblioteca inteira com todas as 40 ferramentas clínicas nas 5 frentes, 40 roteiros profissionais de aplicação, versão para usar na tela sem impressora e 6 bônus exclusivos — incluindo o Plano B, Planejamento de Sessões, Mapa das Pequenas Conquistas, Devolutivas, Sessão para Casa e o jogo interativo digital Desafio Freio Rápido.",
  },
  {
    q: "Preciso imprimir tudo para conseguir usar?",
    a: "Não. Todos os materiais vêm prontos em PDF para imprimir quando quiser usar na mesa do consultório, mas você também conta com recursos pensados para abrir direto na tela do tablet, notebook ou celular - ideal para atendimentos online ou quando a criança recusa atividades no papel.",
  },
  {
    q: "Por quanto tempo tenho acesso e como recebo?",
    a: "O acesso é enviado para o seu e-mail imediatamente após a confirmação da compra. Você entra na biblioteca usando o mesmo e-mail informado no checkout e pode usar a plataforma com calma no seu dia a dia clínico.",
  },
  {
    q: "Qual é a abordagem dos materiais? Posso adaptar para a minha linha?",
    a: "Os recursos são baseados em estratégias práticas de manejo comportamental e regulação emocional — com forte aderência à TCC e abordagens comportamentais, mas estruturados com guias flexíveis para você adaptar à sua condução clínica.",
  },
];

export function SalesPage() {
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [upsellRequested, setUpsellRequested] = useState(false);
  const pendingCheckout = !CHECKOUT_LINKS.basico || !CHECKOUT_LINKS.completo;

  return (
    <main className="min-h-screen bg-[#F7F4EC] font-sans text-[#20384B]">
      <UrgencyBar />
      {/* Hero */}
      <section className="bg-[#F7F4EC] px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-3xl text-center md:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#B65E4B]">
            Biblioteca profissional para psicólogos
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#20384B] md:text-6xl">
            <span className="text-[#D77B69]"><span className="text-[#20384B]">40</span> ferramentas clínicas</span> + <span className="text-[#D77B69]"><span className="text-[#20384B]">40</span> roteiros de aplicação</span> + <span className="text-[#D77B69]">jogo digital</span> para manejar atendimentos <span className="text-[#D77B69] underline decoration-[#D77B69] decoration-4 underline-offset-8">TOD</span> sem improviso.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4A5D6E] md:text-lg">
            Para crianças <span className="font-bold text-[#20384B]">de 4 a 12 anos</span>, organizados em <span className="font-bold text-[#20384B]">5 frentes de intervenção</span>, com materiais para <span className="font-bold text-[#20384B]">imprimir ou usar na tela</span> e escolher conforme o objetivo de cada sessão.
          </p>
          <img
            src="/uploads/mxnw472y-0.jpg"
            alt="Mockup da Caixa de Ferramentas Terapêuticas TOD com livro, cartas de emoção e tablet"
            width="1200"
            height="800"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="mx-auto mt-10 block h-auto w-full max-w-3xl rounded-[16px] object-contain shadow-[0_12px_32px_-12px_rgba(32,56,75,0.28)] md:mt-12"
          />
        </div>
      </section>

      {/* Demonstrativo */}
      <Suspense fallback={null}>
        <DemonstrativoSection />
      </Suspense>

      {/* Dificuldade */}
      <section className="bg-[#FFFDF8] px-5 pb-6 pt-2 md:px-10 md:pb-8 md:pt-2">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#E6DFD3] border-l-4 border-l-[#D77B69] bg-[#FFFDF8] p-4">
          <h2 className="font-serif text-lg font-semibold leading-tight text-[#20384B]">
            Procurar, selecionar e adaptar materiais toma tempo
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5D6E]">
            Você perde tempo procurando e criando materiais, sente falta de opções específicas para TOD e precisa adaptar recursos quando uma atividade não se encaixa.
          </p>
        </div>
      </section>

      {/* Como organiza */}
      <section className="px-5 pb-16 pt-6 md:px-10 md:pb-24 md:pt-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Como a biblioteca organiza a busca e o uso
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A5D6E] md:text-lg">
            Em vez de mais uma pasta de PDFs esquecida no computador, você consulta por filtro e acha o que aplicar em segundos quando a sessão trava.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#E6DFD3] bg-[#FDFBF5] p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${step.pill}`}>
                      <Icon className="size-4 text-[#1F3449]" strokeWidth={1.75} aria-hidden="true" />
                      <span className={`text-xs font-bold ${step.num}`}>{step.number}</span>
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#1F3449]">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D6E]">{step.text}</p>
                </div>
              );
            })}
            <div className="col-span-2 rounded-2xl border border-[#E6DFD3] bg-[#FFFDF8] p-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9DCF5] px-3 py-1.5">
                  <SlidersHorizontal className="size-4 text-[#1F3449]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-sm font-bold text-[#20384B]">Filtros combináveis em segundos</span>
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5D6E]">
                Encontre exatamente o que precisa por palavra-chave, frente terapêutica, faixa etária (4–12 anos), situação clínica, momento da sessão, tipo de recurso ou uso na tela sem impressora.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {filterTerms.map((term) => (
                  <span
                    key={term}
                    className="rounded-full bg-[#F7F4EC] px-2.5 py-1 text-[11px] font-medium text-[#4A5D6E]"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bônus */}
      <Suspense fallback={null}>
        <BonusSection />
      </Suspense>

      {/* Planos */}
      <section id="planos" className="scroll-mt-6 bg-[#FFFDF8] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Escolha a opção ideal para você
          </h2>
          <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-8">
            {plans.map((plan, index) => (
              <Fragment key={plan.key}>
              {index === 1 && (
                <div className="rounded-2xl bg-[#F5C542] px-5 py-5 text-center text-[#20384B] shadow-sm md:px-8">
                  <p className="text-base font-semibold leading-snug md:text-lg">
                    <span className="font-bold">92%</span> das pessoas aproveitam o plano abaixo
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-[#22855A] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
                    ⚡ MAIS VENDIDO
                  </span>
                </div>
              )}
              <div
                id={plan.highlight ? "plano-completo" : undefined}
                className={`relative flex flex-col rounded-2xl border p-6 md:p-8 ${
                  plan.highlight
                    ? "border-[#3B1E54] bg-[#3B1E54] text-white shadow-md"
                    : "border-[#D77B69] bg-[#FFFDF8]"
                }`}
              >
                {plan.topBadge && (
                  <p className="-mt-2 mb-6 self-center rounded-full bg-[#22855A] px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wide text-white">
                    {plan.topBadge}
                  </p>
                )}
                {plan.image && (
                  <img
                    src={plan.image}
                    alt="Caixa de Ferramentas Terapêuticas TOD com os kits do Plano Completo"
                    width="600"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto mb-6 h-72 w-auto max-w-full rounded-xl object-contain md:h-80"
                  />
                )}
                {plan.badge && (
                  <p className="-mt-2 mb-6 self-center rounded-full bg-[#D77B69] px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wide text-[#20384B]">
                    {plan.badge}
                  </p>
                )}
                <h3 className={`font-serif text-2xl font-semibold ${plan.highlight ? "text-white" : ""}`}>{plan.name}</h3>
                <p className="mt-4 text-4xl font-bold">{plan.price}</p>
                {plan.intro && (
                  <p className="mt-6 text-sm font-semibold text-[#20384B]/80">{plan.intro}</p>
                )}
                <ul className={`${plan.intro ? "mt-3" : "mt-6"} space-y-3`}>
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm md:text-base">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${plan.highlight ? "text-[#D77B69]" : "text-[#B65E4B]"}`}
                        aria-hidden="true"
                      />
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
                    onClick={
                      plan.key === "basico"
                        ? () => {
                            setUpsellRequested(true);
                            setUpsellOpen(true);
                          }
                        : undefined
                    }
                  />
                  {!CHECKOUT_LINKS[plan.key] && (
                    <p className={`text-center text-xs ${plan.highlight ? "text-white/70" : "text-[#20384B]/60"}`}>
                      Destino de compra em revisão.
                    </p>
                  )}
                </div>
              </div>
              </Fragment>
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
      <section className="px-5 pb-4 pt-16 md:px-10 md:pb-6 md:pt-20">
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

      {/* Benefícios práticos + CTA */}
      <Suspense fallback={null}>
        <BenefitsCtaSection />
      </Suspense>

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
      <section className="bg-[#F7F4EC] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Não perca essa oportunidade de ampliar seu repertório!
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4A5D6E] md:text-lg">
            Ao adquirir a Caixa de Ferramentas Terapêuticas TOD, você passa a contar com recursos prontos, guias práticos e apoio visual para crianças de 4 a 12 anos — menos tempo procurando atividades e mais foco no que importa: o atendimento.
          </p>
          <div className="mx-auto mt-8 max-w-sm">
            <Button
              asChild
              className="h-12 w-full rounded-full bg-[#22855A] px-6 text-base font-semibold text-white shadow-none hover:bg-[#1B6E49]"
            >
              <a
                href="#planos"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById("plano-completo")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                QUERO GARANTIR MEU ACESSO
              </a>
            </Button>
          </div>
          {pendingCheckout && (
            <p className="mt-6 text-xs text-[#20384B]/60">
              Links de checkout pendentes de revisão em src/config/sales.ts.
            </p>
          )}
        </div>
      </section>

      {upsellRequested && (
        <Suspense fallback={null}>
          <UpsellDialog open={upsellOpen} onOpenChange={setUpsellOpen} />
        </Suspense>
      )}

      <footer className="bg-[#20384B] px-5 py-8 text-center text-sm leading-relaxed text-[#FFFDF8]/80 md:px-10">
        <p>© Todos os direitos reservados.</p>
        <p className="mx-auto mt-3 max-w-3xl text-xs text-[#FFFDF8]/60">
          Esta página não é afiliada, associada, autorizada, endossada nem de qualquer forma conectada ao Facebook ou à Meta Platforms, Inc. e suas subsidiárias. Facebook e Meta são marcas registradas de seus respectivos proprietários.
        </p>
      </footer>
    </main>
  );
}
