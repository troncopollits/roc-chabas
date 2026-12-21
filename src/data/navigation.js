export const mainNav = [
  { key: "nav.associacio", path: "associacio" },
  { key: "nav.rocChabas", path: "roc-chabas" },
  { key: "nav.revista", path: "revista" },
  { key: "nav.arxiu", path: "arxiu" },
  { key: "nav.activitats", path: "activitats" },
  { key: "nav.contacte", path: "contacte" },
];

// Pie de página: tres grupos de enlaces
export const footerNav = [
  {
    key: "footer.arxiu",
    links: [
      { key: "footer.revistes", path: "revistes" },
      { key: "footer.documents", path: "arxiu" },
      { key: "footer.personages", path: "personages" },
      { key: "footer.deniaAntiga", path: "denia-antiga" },
    ],
  },
  {
    key: "footer.associacio",
    links: [
      { key: "nav.rocChabas", path: "roc-chabas" },
      { key: "footer.quiSom", path: "associacio" },
      { key: "nav.activitats", path: "activitats" },
      { key: "footer.participa", path: "participa" },
    ],
  },
  {
    key: "footer.informacio",
    links: [
      { key: "footer.normes", path: "normes-del-puig" },
      { key: "nav.contacte", path: "contacte" },
      { key: "legal.avisLegal", path: "avis-legal" },
      { key: "legal.privacitat", path: "privacitat" },
    ],
  },
];

export const xarxes = [
  { nom: "X", usuari: "@CulturalRoc", url: "https://x.com/CulturalRoc" },
  {
    nom: "Facebook",
    usuari: "@rocchabas",
    url: "https://www.facebook.com/rocchabas",
  },
];
