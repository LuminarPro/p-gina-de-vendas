import { createFileRoute } from "@tanstack/react-router";
import { SalesPage } from "@/components/sales/SalesPage";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Caixa de Ferramentas Terapêuticas TOD" },
      {
        name: "description",
        content:
          "Biblioteca profissional de recursos para psicólogos que atendem crianças de 4 a 12 anos com TOD.",
      },
      { property: "og:title", content: "Caixa de Ferramentas Terapêuticas TOD" },
      {
        property: "og:description",
        content:
          "Biblioteca profissional de recursos para psicólogos que atendem crianças de 4 a 12 anos com TOD.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <SalesPage />;
}
