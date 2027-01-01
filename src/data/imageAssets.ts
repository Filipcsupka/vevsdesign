export type ImageAsset = {
  src: string;
  alt: string;
};

const IMAGE_VERSION = "gallery-refresh-13";
export const FALLBACK_IMAGE = "/images/gallery/placeholder.png";

export const GALLERY_IMAGES: ImageAsset[] = [
  { src: withImageVersion(FALLBACK_IMAGE), alt: "Svadobná výzdoba" },
  { src: withImageVersion(FALLBACK_IMAGE), alt: "Detail výzdoby" },
  { src: withImageVersion(FALLBACK_IMAGE), alt: "Svadobný stôl" },
  { src: withImageVersion(FALLBACK_IMAGE), alt: "Srdcový stojan" },
  { src: withImageVersion(FALLBACK_IMAGE), alt: "Výzdoba obradu" },
  { src: withImageVersion(FALLBACK_IMAGE), alt: "Kvety a ikebany" },
];

export function packageImage(packageId: string, label: string): ImageAsset {
  return numberedCollectionFirst(
    numberedCollection(`/images/packages/balik-${packageId}`, label, PACKAGE_IMAGE_COUNTS[packageId] ?? 0),
    label
  );
}

export function packageDetailImages(packageId: string, label: string): ImageAsset[] {
  return numberedCollectionOrFallback(
    numberedCollection(`/images/packages/balik-${packageId}`, label, PACKAGE_IMAGE_COUNTS[packageId] ?? 0),
    label
  );
}

export function serviceImage(category: "Doplnky na mieru" | "Doplnky pre hostí", serviceId: string, label: string): ImageAsset {
  return numberedCollectionFirst(serviceImages(category, serviceId, label), label);
}

export function serviceDetailImages(category: "Doplnky na mieru" | "Doplnky pre hostí", serviceId: string, label: string): ImageAsset[] {
  return numberedCollectionOrFallback(serviceImages(category, serviceId, label), label);
}

export function rentalImage(categoryId: string, offerId: string, label: string): ImageAsset {
  return numberedCollectionFirst(rentalImages(categoryId, offerId, label), label);
}

export function rentalDetailImages(categoryId: string, offerId: string, label: string): ImageAsset[] {
  return numberedCollectionOrFallback(rentalImages(categoryId, offerId, label), label);
}

export function nfcHeartImage(): ImageAsset {
  return numberedCollectionFirst(nfcHeartImages(), "NFC srdce");
}

export function nfcHeartDetailImages(): ImageAsset[] {
  return numberedCollectionOrFallback(nfcHeartImages(), "NFC srdce");
}

const PACKAGE_IMAGE_COUNTS: Record<string, number> = {
  s: 0,
  m: 0,
  l: 0,
};

const SERVICE_IMAGE_COUNTS: Record<string, number> = {
  "doplnky-na-mieru:zapich-do-torty": 1,
  "doplnky-na-mieru:pozvanky": 2,
  "doplnky-na-mieru:menovky": 7,
  "doplnky-na-mieru:menu": 2,
  "doplnky-na-mieru:menu-s-menovkou": 3,
  "doplnky-na-mieru:balik-tlacovin": 10,
  "doplnky-na-mieru:cisla-stolov": 5,
  "doplnky-na-mieru:servitky": 3,
  "doplnky-na-mieru:svetielka": 3,
  "doplnky-na-mieru:kniha-hosti": 1,
  "doplnky-na-mieru:box-na-obalky": 2,
  "doplnky-na-mieru:dekorativne-obalky": 1,
  "doplnky-na-mieru:strom-na-platne": 2,
  "doplnky-na-mieru:uvitacia-tabula": 2,
  "doplnky-na-mieru:uvitacia-latka": 4,
  "doplnky-na-mieru:zrkadlo-s-menami-a-textom": 2,
  "doplnky-na-mieru:zasadaci-poriadok-v-obraze": 2,
  "doplnky-na-mieru:zasadaci-poriadok-na-tabuli": 0,
  "doplnky-na-mieru:zasadaci-poriadok-visiaci": 1,
  "doplnky-na-mieru:zasadaci-poriadok-luxury": 1,
  "doplnky-na-mieru:uvitacia-latka-s-fotkami": 1,
  "doplnky-na-mieru:vyzdoba-vchodu": 2,
  "doplnky-na-mieru:champagne-stena": 1,
  "doplnky-na-mieru:klubove-taniere": 1,
  "doplnky-na-mieru:naramky": 2,
  "doplnky-pre-hosti:prstenec-diamond": 1,
  "doplnky-pre-hosti:cigar-bar": 3,
  "doplnky-pre-hosti:okuliare": 1,
  "doplnky-pre-hosti:flasticky": 1,
  "doplnky-pre-hosti:domaci-med": 1,
};

const RENTAL_IMAGE_COUNTS: Record<string, number> = {
  "kvetinova-vyzdoba:ikebana-na-stoly": 2,
  "kvetinova-vyzdoba:ikebana-na-stoly-s-vazami-okolo": 3,
  "kvetinova-vyzdoba:ikebana-s": 3,
  "kvetinova-vyzdoba:ikebana-m": 2,
  "kvetinova-vyzdoba:ikebana-s-uzkymi-svietnikmi": 1,
  "kvetinova-vyzdoba:dlha-ikebana": 1,
  "kvetinova-vyzdoba:padava-ikebana": 2,
  "stojany-zrkadla:stojan-vlna": 1,
  "stojany-zrkadla:stojan-oval-s-bocnymi-vlnami": 1,
  "stojany-zrkadla:stojan-oval-s-vlnovym-navlekom": 3,
  "stojany-zrkadla:stojan-2x2m": 1,
  "stojany-zrkadla:fotostena-s-vlastnym-bannerom": 4,
  "stojany-zrkadla:fotostena-na-eventy": 1,
  "stojany-zrkadla:srdcovy-stojan": 1,
  "stojany-zrkadla:stojace-tyce-s-balonmi": 1,
  "ostatne:capovacie-stanice": 4,
  "ostatne:drevene-boxy": 2,
  "ostatne:lampase": 3,
  "vazy-svietniky:vysoke-svietniky": 1,
  "vazy-svietniky:presklenny-svietnik": 2,
  "vazy-svietniky:champagne-svietniky": 1,
  "vazy-svietniky:dekoracna-vaza-so-strapcami": 2,
  "vazy-svietniky:vysoke-vazy": 1,
  "vazy-svietniky:uzke-vazy": 1,
  "vazy-svietniky:jednostlpova-vaza": 1,
  "vazy-svietniky:stvorstlpova-vaza": 1,
  "ostatne:champagne-tower": 1,
  "ostatne:behun-stola": 1,
  "detsky-kutik:detsky-kutik": 1,
};

function serviceCategoryFolder(category: "Doplnky na mieru" | "Doplnky pre hostí") {
  return category === "Doplnky na mieru" ? "doplnky-na-mieru" : "doplnky-pre-hosti";
}

function rentalCategoryFolder(categoryId: string) {
  return categoryId.replace(/^prenajom-/, "");
}

function serviceImages(category: "Doplnky na mieru" | "Doplnky pre hostí", serviceId: string, label: string) {
  if (serviceId === "nfc-srdce") return nfcHeartImages();
  const folder = serviceCategoryFolder(category);
  return numberedCollection(
    `/images/services/${folder}/${serviceId}`,
    label,
    SERVICE_IMAGE_COUNTS[`${folder}:${serviceId}`] ?? 0
  );
}

function rentalImages(categoryId: string, offerId: string, label: string) {
  const folder = rentalCategoryFolder(categoryId);
  return numberedCollection(
    `/images/rental/${folder}/${offerId}`,
    label,
    RENTAL_IMAGE_COUNTS[`${folder}:${offerId}`] ?? 0
  );
}

function nfcHeartImages() {
  return numberedCollection("/images/nfc-srdce", "NFC srdce", 2);
}

function numberedCollection(basePath: string, label: string, count: number): ImageAsset[] {
  return Array.from({ length: count }, (_, index) => ({
    src: withImageVersion(`${basePath}/${String(index + 1).padStart(2, "0")}.jpg`),
    alt: index === 0 ? label : `${label} - foto ${index + 1}`,
  }));
}

function numberedCollectionFirst(images: ImageAsset[], label: string): ImageAsset {
  return images[0] ?? { src: FALLBACK_IMAGE, alt: label };
}

function numberedCollectionOrFallback(images: ImageAsset[], label: string): ImageAsset[] {
  return images.length ? images : [{ src: FALLBACK_IMAGE, alt: label }];
}

function withImageVersion(path: string) {
  return `${path}?v=${IMAGE_VERSION}`;
}
