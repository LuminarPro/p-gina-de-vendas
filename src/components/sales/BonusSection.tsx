import { Gamepad2 } from "lucide-react";

import { getBonusAsset } from "@/data/bonus-assets";

const bonuses = [
  {
    badge: "BÔNUS 1",
    title: "Kit Plano B",
    assetId: 1 as number | null,
    description:
      "Para aqueles dias em que a criança trava, recusa tudo ou muda o humor no meio da sessão. Tenha saídas rápidas e prontas para contornar a resistência sem perder o atendimento.",
  },
  {
    badge: "BÔNUS 2",
    title: "Kit Planejamento de Sessões TOD",
    assetId: 2 as number | null,
    description:
      "Modelos práticos para definir o objetivo do encontro, escolher os recursos certos e registrar a evolução em poucos minutos — sem precisar preparar tudo do zero toda semana.",
  },
  {
    badge: "BÔNUS 3",
    title: "Mapa das Pequenas Conquistas",
    assetId: 3 as number | null,
    description:
      "Um quadro visual para mostrar à própria criança e à família os avanços graduais entre uma sessão e outra, fortalecendo o vínculo e a motivação sem depender de promessas irreais.",
  },
  {
    badge: "BÔNUS 4",
    title: "Kit Devolutivas TOD",
    assetId: 4 as number | null,
    description:
      "Roteiros visuais e objetivos para conduzir conversas mais seguras com pais e responsáveis, explicando o que foi trabalhado em sessão com clareza e sem improviso.",
  },
  {
    badge: "BÔNUS 5",
    title: "Kit Da Sessão para Casa",
    assetId: 5 as number | null,
    description:
      "Propostas simples e visuais para orientar a família no que continuar aplicando na rotina de casa, estendendo o efeito do atendimento para fora do consultório.",
  },
  {
    badge: "BÔNUS 6",
    title: "Jogo Digital Desafio Freio Rápido",
    assetId: 6 as number | null,
    description:
      "Jogo interativo para usar direto no computador ou tablet em sessão, treinando pausa, espera de turno e controle da impulsividade de forma lúdica - com modo sensorial suave para crianças mais sensíveis.",
  },
];

export function BonusSection() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl font-semibold leading-tight md:text-4xl">
          <span className="text-[#D77B69]">6 bônus exclusivos</span> liberados no Plano <span className="text-[#D77B69]">Completo</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-[#20384B]/80 md:text-lg">
          Materiais complementares prontos para destravar sessões difíceis, agilizar seu planejamento e alinhar o trabalho com a família.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bonuses.map((bonus) => {
            const asset = bonus.assetId ? getBonusAsset(bonus.assetId) : undefined;
            return (
              <article
                key={bonus.badge}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#20384B]/10 bg-[#FFFDF8]"
              >
                <div className="flex items-center justify-center bg-[#F7F4EC] p-4">
                  {asset ? (
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      width="220"
                      height="293"
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full max-w-[220px] object-contain"
                    />
                  ) : (
                    <div className="flex aspect-[3/4] w-full max-w-[220px] items-center justify-center rounded-xl bg-[#20384B]/5">
                      <Gamepad2 className="size-16 text-[#B65E4B]" strokeWidth={1.25} aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#B65E4B]">
                    {bonus.badge}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#20384B]">
                    {bonus.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#20384B]/80">{bonus.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
