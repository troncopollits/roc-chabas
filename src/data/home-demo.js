// Datos provisionales. En la Fase 6 vendrán de Sanity.
export const docsDemo = [
  {
    type: "article",
    title: "L'aigua potable en Dénia",
    tag: { va: "Història de Dénia", es: "Historia de Dénia" },
    image: "/img/gravats/aigua-potable.svg",
  },
  {
    type: "article",
    title: "Diana, el barri marítim segregat (1837–1839)",
    tag: { va: "Història de Dénia", es: "Historia de Dénia" },
    image: "/img/gravats/barri-maritim.svg",
  },
  {
    type: "revista",
    title: "[Nom de la revista] · Núm. [X]",
    tag: { va: "[Data]", es: "[Fecha]" },
    image: "/img/gravats/revista.svg",
  },
  {
    type: "arxiu",
    title: "[Títol del document d'arxiu]",
    tag: { va: "[Etiqueta]", es: "[Etiqueta]" },
    image: "/img/gravats/arxiu.svg",
  },
];

export const typeLabels = {
  article: { va: "Article", es: "Artículo" },
  revista: { va: "Revista", es: "Revista" },
  arxiu: { va: "Arxiu", es: "Archivo" },
};

export const activitatsDemo = {
  next: {
    day: "[DD]",
    month: { va: "[Mes]", es: "[Mes]" },
    title: { va: "[Títol de l'activitat]", es: "[Título de la actividad]" },
    place: "[Lloc] · [Hora]",
  },
  recent: [
    {
      month: { va: "Octubre", es: "Octubre" },
      title: {
        va: "Fira d'Associacions de Dénia",
        es: "Feria de Asociaciones de Dénia",
      },
    },
    {
      month: { va: "Abril", es: "Abril" },
      title: {
        va: "Homenatge a Roc Chabàs en l'aniversari de la seua mort",
        es: "Homenaje a Roc Chabàs en el aniversario de su muerte",
      },
    },
  ],
};
