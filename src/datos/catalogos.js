// Listas fijas que usa el formulario de libros (para los selects)

export const GENEROS = [
  "Novela",
  "Cuentos",
  "Ciencia ficción",
  "Fantasía",
  "Misterio",
  "Terror",
  "Romance",
  "Histórico",
  "Biografía",
  "Poesía",
  "Ensayo",
  "Infantil",
  "Autoayuda",
  "Tecnología",
];

// Años desde el actual hasta 1800 (del más nuevo al más viejo)
const anioActual = new Date().getFullYear();
export const ANIOS = Array.from(
  { length: anioActual - 1800 + 1 },
  (_, i) => anioActual - i
);
