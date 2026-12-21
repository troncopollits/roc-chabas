// Así todas las consultas viven juntas y no repartidas por las páginas
export const revistesPortada = `
  *[_type == "revista"] | order(ordre asc) {
    _id,
    nom,
    lema,
    periode,
    ordre,
    "slug": slug.current,
    "numeros": *[_type == "numero" && revista._ref == ^._id] | order(data desc)[0...4] {
      _id,
      nomEdicio,
      numero,
      titular,
      "slug": slug.current,
      "portada": portada.asset->url,
      "pdf": pdf.asset->url
    }
  }
`;

export const arxiuPortada = `{
  "documents": *[_type == "documentArxiu" && autorisacio == "si"]
    | order(_createdAt desc)[0...4] {
      _id,
      titol,
      "slug": slug.current,
      any,
      idioma,
      "tipus": tipus->{ nomVa, nomEs },
      "autor": autor->nom,
      "portada": portada.asset->url,
      "temes": temes[0...2]->{ nomVa, nomEs, "slug": slug.current }
    },
  "temes": *[_type == "etiqueta" && familia == "tema"] | order(nomVa asc) {
    _id,
    nomVa,
    nomEs,
    "slug": slug.current,
    "total": count(*[_type == "documentArxiu" && autorisacio == "si" && references(^._id)])
  }
}`;

// $hui es la fecha de hoy (AAAA-MM-DD); se la pasamos desde el componente
export const activitatsPortada = `{
  "proxima": *[_type == "activitat" && data >= $hui] | order(data asc)[0] {
    _id, titol, "slug": slug.current, data, lloc, hora
  },
  "anteriors": *[_type == "activitat" && data < $hui] | order(data desc)[0...3] {
    _id, titol, "slug": slug.current, data,
    "tipus": tipusActivitat[0]->{ nomVa, nomEs }
  }
}`;
