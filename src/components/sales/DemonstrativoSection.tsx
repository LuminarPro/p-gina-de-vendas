import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const frentes = [
  {
    number: "01",
    title: "Tolerância à frustração",
    text: "Recursos para lidar com erros, esperas, regras e mudanças de plano.",
  },
  {
    number: "02",
    title: "Raiva e regulação emocional",
    text: "Apoio visual para reconhecer sinais de irritação e retomar a calma.",
  },
  {
    number: "03",
    title: "Oposição e flexibilidade",
    text: "Materiais para transições, combinados e redução de recusa em sessão.",
  },
  {
    number: "04",
    title: "Impulsividade e autorregulação",
    text: "Atividades de pausa, freio motor, espera de turno e controle de ação.",
  },
  {
    number: "05",
    title: "Engajamento e vínculo terapêutico",
    text: "Propostas lúdicas para iniciar a sessão e fortalecer a aliança com a criança.",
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

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {frentes.map((frente) => (
            <article
              key={frente.number}
              className="flex flex-col rounded-2xl border border-[#20384B]/10 bg-[#F7F4EC] p-5 transition-colors hover:border-[#D77B69]/60"
            >
              <span className="font-serif text-2xl text-[#B65E4B]">{frente.number}</span>
              <h3 className="mt-3 text-base font-bold leading-snug text-[#20384B]">{frente.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#20384B]/80">{frente.text}</p>
            </article>
          ))}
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
              {fichas.map((ficha, index) => (
                <CarouselItem key={ficha.src} className="basis-[82%] sm:basis-1/2 lg:basis-1/3">
                  <figure className="overflow-hidden rounded-2xl border border-[#20384B]/10 bg-[#F7F4EC] p-3 shadow-sm">
                    <img
                      src={ficha.src}
                      alt={ficha.alt}
                      loading={index === 0 ? "eager" : "lazy"}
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
