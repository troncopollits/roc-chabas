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
