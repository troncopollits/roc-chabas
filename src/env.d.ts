interface ImportMetaEnv {
  readonly SANITY_PROJECT_ID: string;
  readonly SANITY_DATASET: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/* Qué hace:

interface ImportMetaEnv le dice a TypeScript qué variables hay en import.meta.env y que son texto (string).
readonly indica que se pueden leer pero no modificar desde el código.
Cada vez que añadas una variable nueva al .env, añade también su línea aquí.
*/
