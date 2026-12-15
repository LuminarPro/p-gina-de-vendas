import { useEffect, useState } from "react";
import { type LucideIcon } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

type Frente = {
  number: string;
  title: string;
  support: string;
  bg: string;
  image: string | null;
  alt: string;
  icon: LucideIcon | null;
  wide?: boolean;
};

const frentes: Frente[] = [
  {
    number: "01",
    title: "Tolerância à frustração",
    support: "Erros e esperas",
    bg: "#D6EBF6",
    image: "/uploads/mxnypmzd-0.jpg",
    alt: "Menino de moletom verde com a mão na testa, em sinal de cansaço",
    icon: null,
  },
  {
    number: "02",
    title: "Raiva e regulação",
    support: "Sinais e calma",
    bg: "#FADDDC",
    image: "/uploads/mxnypmzd-1.jpg",
    alt: "Menino de moletom vermelho com punhos cerrados, em sinal de raiva",
    icon: null,
  },
  {
    number: "03",
    title: "Oposição e flexibilidade",
    support: "Combinados e recusa",
    bg: "#DDF0DF",
    image: "/uploads/mxnypmzd-2.jpg",
    alt: "Menino pensativo sentado diante de duas cartas",
    icon: null,
  },
  {
    number: "04",
    title: "Impulsividade",
    support: "Pausa e turno",
    bg: "#FCEBC0",
    image: "/uploads/mxnyro55-0.jpg",
    alt: "Menino de cabelo cacheado e óculos com controles de play, pausa e stop, em sinal de pausa e turno",
    icon: null,
  },
  {
    number: "05",
    title: "Engajamento e vínculo",
    support: "Início de sessão e aliança",
    bg: "#E9DCF5",
    image: "/uploads/mxnyro55-1.jpg",
    alt: "Duas meninas desenhando juntas em uma mesa, em sinal de engajamento e vínculo",
    icon: null,
    wide: true,
  },
];

// Fichas reais exibidas no carrossel. Para adicionar as próximas, inclua novos itens aqui.
const fichas = [
  {
    src: "/uploads/mxnx8khv-0.jpg",
    alt: "Ficha de exemplo da biblioteca TOD (1 de 5)",
  },
  {
    src: "/uploads/mxnx8khv-1.jpg",
    alt: "Ficha de exemplo da biblioteca TOD (2 de 5)",
  },
  {
    src: "/uploads/mxnx8khv-2.jpg",
    alt: "Ficha de exemplo da biblioteca TOD (3 de 5)",
  },
  {
    src: "/uploads/mxnxaq4h-0.jpg",
    alt: "Ficha de exemplo da biblioteca TOD: Formatos (4 de 5)",
  },
  {
    src: "/uploads/mxnxaq4i-1.jpg",
    alt: "Ficha de exemplo da biblioteca TOD: Plano Completo (5 de 5)",
  },
];

const AUTOPLAY_MS = 800;

export function DemonstrativoSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => api.scrollNext(), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [api, paused]);

  return (
    <section className="bg-[#FFFDF8] px-5 pb-4 pt-16 md:px-10 md:pb-4 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl font-semibold leading-tight md:text-4xl">
          Como a biblioteca é organizada por dentro
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-[#20384B]/80 md:text-lg">
          Escolha a frente de intervenção conforme o momento da criança e acesse o recurso pronto com guia de aplicação.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5">
          {frentes.map((frente) => {
            const Icon = frente.icon;
            const wide = frente.wide === true;
            return (
              <article
                key={frente.number}
                className={`flex rounded-2xl p-3 transition-transform hover:-translate-y-0.5 ${
                  wide
                    ? "col-span-2 flex-row items-center gap-4 text-left lg:col-span-1 lg:flex-col lg:text-center"
                    : "flex-col items-center text-center"
                }`}
                style={{ backgroundColor: frente.bg }}
              >
                {frente.image ? (
                  <div className="size-[72px] shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={frente.image}
                      alt={frente.alt}
                      width="72"
                      height="72"
                      loading="lazy"
                      decoding="async"
                      className="size-full scale-125 object-cover mix-blend-multiply"
                    />
                  </div>
                ) : (
                  <div className="flex size-[72px] shrink-0 items-center justify-center rounded-xl bg-white/60">
                    {Icon && <Icon className="size-9 text-[#20384B]" strokeWidth={1.5} aria-hidden="true" />}
                  </div>
                )}
                <div
                  className={`flex min-w-0 flex-col ${
                    wide ? "mt-0 items-start lg:mt-3 lg:items-center" : "mt-3 items-center"
                  }`}
                >
                  <h3 className="text-sm font-bold leading-snug text-[#20384B]">{frente.title}</h3>
                  <p className="mt-1 text-xs leading-snug text-[#20384B]/75">{frente.support}</p>
                  <span className="mt-2 inline-flex rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#20384B]">
                    8 recursos
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <h3 className="mt-20 text-center font-serif text-2xl font-semibold leading-tight md:text-3xl">
          Conheça na prática como os recursos vêm organizados
        </h3>

        <div className="mt-8">
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true }}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <CarouselContent>
              {fichas.map((ficha) => (
                <CarouselItem key={ficha.src} className="basis-[82%] sm:basis-1/2 lg:basis-1/3">
                  <figure className="overflow-hidden rounded-2xl border border-[#20384B]/10 bg-[#F7F4EC] p-3 shadow-sm">
                    <img
                      src={ficha.src}
                      alt={ficha.alt}
                      width="600"
                      height="800"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/4] h-auto w-full rounded-xl bg-white object-contain"
                    />
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="mt-6 flex items-center justify-center gap-2">
            {fichas.map((ficha, index) => (
              <button
                key={ficha.src}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Ir para a ficha ${index + 1}`}
                aria-current={selected === index}
                className={`h-2.5 rounded-full transition-all ${
                  selected === index ? "w-8 bg-[#D77B69]" : "w-2.5 bg-[#20384B]/20 hover:bg-[#20384B]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
