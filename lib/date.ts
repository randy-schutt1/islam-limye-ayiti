const MONTHS_HT = [
  "janvye",
  "fevriye",
  "mas",
  "avril",
  "me",
  "jen",
  "jiyè",
  "out",
  "septanm",
  "oktòb",
  "novanm",
  "desanm",
];

export function formatDateHt(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  return `${date.getUTCDate()} ${MONTHS_HT[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
