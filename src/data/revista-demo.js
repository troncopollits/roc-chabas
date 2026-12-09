// Datos provisionales. En la Fase 6 vendrán de Sanity.
export const revistaDemo = {
  name: "[Nom de la revista]",
  stats: ["[XX]", "[AAAA]", "[XXX]", "[XX]"],
  latest: {
    number: "[X]",
    date: "[Mes i any]",
    pages: 7,
    articles: [
      { page: 3, title: "[Editorial]", author: "Pedro Fuentes Caballero" },
      {
        page: 4,
        title: "[Títol del primer article]",
        author: "[Autor o autora]",
      },
      {
        page: 5,
        title: "[Títol del segon article]",
        author: "[Autor o autora]",
      },
      {
        page: 6,
        title: "[Títol del tercer article]",
        author: "[Autor o autora]",
      },
    ],
  },
  previous: ["[X-1]", "[X-2]", "[X-3]", "[X-4]", "[X-5]", "[X-6]"],
  topics: [
    {
      slug: "historia-denia",
      va: "Història de Dénia",
      es: "Historia de Dénia",
      count: "[n]",
    },
    { slug: "llengua", va: "Llengua", es: "Lengua", count: "[n]" },
    { slug: "personatges", va: "Personatges", es: "Personajes", count: "[n]" },
    {
      slug: "festes",
      va: "Festes i tradicions",
      es: "Fiestas y tradiciones",
      count: "[n]",
    },
    { slug: "renaixenca", va: "Renaixença", es: "Renaixença", count: "[n]" },
    { slug: "roc-chabas", va: "Roc Chabàs", es: "Roc Chabàs", count: "[n]" },
    { slug: "patrimoni", va: "Patrimoni", es: "Patrimonio", count: "[n]" },
  ],
};
