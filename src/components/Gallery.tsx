"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { normalizeQuantity, type PriceKind } from "@/components/contactSelection";
import { useSelections } from "@/components/SelectionProvider";
import { createPortal } from "react-dom";
import ModalImageGallery from "@/components/ModalImageGallery";
import QuantityInput from "@/components/QuantityInput";
import ShowcaseTile from "@/components/ShowcaseTile";
import { rentalDetailImages, rentalImage } from "@/data/imageAssets";

export type RentalOffer = {
  id: string;
  title: string;
  price?: string;
  unitPrice?: number | null;
  priceKind?: PriceKind;
  unitLabel?: string;
  hideQuantityField?: boolean;
  hideImage?: boolean;
  imageCategoryId?: string;
  lead?: string;
  text?: string;
  description?: string;
  details?: string;
};

export type RentalCategory = {
  id: string;
  title: string;
  text: string;
  price: string;
  lead: string;
  offers: RentalOffer[];
  details?: string;
  note?: string;
  // Offer whose photo is used as the category cover (defaults to the first with an image).
  coverOfferId?: string;
};

const RENTAL_CATEGORIES: RentalCategory[] = [
  {
    id: "prenajom-kvetinova-vyzdoba",
    title: "Kvetinová výzdoba",
    text: "",
    price: "Cena individuálne",
    lead: "Kvetinovú výzdobu pripravujeme tak, aby jemne doplnila štýl svadby a prirodzene nadviazala na ostatné dekorácie.",
    coverOfferId: "dlha-ikebana",
    offers: [
      {
        id: "ikebana-gypsomilka",
        price: "30 €",
        unitPrice: 30,
        priceKind: "fixed",
        title: "Ikebana gypsomilka",
        description: "Ak hľadáte čistý a jemný štýl, táto ikebana zodvihne Vašu tému svadby.",
        lead: "Ak hľadáte čistý a jemný štýl, táto ikebana zodvihne Vašu tému svadby. Vhodná na stred stola, na vázu alebo len tak v priestore či na obrade.",
      },
      {
        id: "ikebana-z-kvetov",
        price: "35 €",
        unitPrice: 35,
        priceKind: "fixed",
        title: "Ikebana z kvetov",
        description: "Rôznorodá, elegantná alebo výrazná.",
        lead: "Vhodná pre stred stola, na vázu alebo len tak v priestore či na obrade. Ide o mix živých a umelých kvetov.",
      },
      {
        id: "ikebana-na-stoly",
        title: "Ikebana so sviečkami a vázou",
        price: "40 €",
        unitPrice: 40,
        priceKind: "fixed",
        description: "Obsahuje všetky kvety ako na fotke vo Vašich požadovaných farbách.",
        lead: "Obsahuje všetky kvety ako na fotke vo Vašich požadovaných farbách. Vysoká váza v strede so živou ružou. Dva poháre s plávajúcimi sviečkami.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska od 4 ks vyššie alebo aj 1 ks pri objednávke nad 100 € (+ príplatok PHM).",
      },
      {
        id: "ikebana-na-stoly-s-vazami-okolo",
        title: "Ikebana s 8 vázami okolo",
        price: "Od 45 €",
        unitPrice: 45,
        priceKind: "from",
        description: "Obsahuje všetky kvety ako na fotke vo Vašich požadovaných farbách.",
        lead: "Obsahuje všetky kvety ako na fotke vo Vašich požadovaných farbách. Vysoká váza v strede so živou ružou. Dva poháre s plávajúcimi sviečkami. Osem váz dookola s umelými kvetmi. Možnosť živých kvetov v 8 vázach naokolo, napríklad po jednej ruži alebo iných kvetov podľa požiadavky v cene 50 - 70 €.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska od 4 ks vyššie alebo aj 1 ks pri objednávke nad 100 € (+ príplatok PHM).",
      },
      {
        id: "mala-ikebana",
        title: "Malá ikebana",
        price: "15 – 20 €",
        unitPrice: 15,
        priceKind: "from",
        description: "Vhodné umiestniť napríklad ku uvítacej tabuli, na obrad pozdĺž uličky alebo pred hlavný stôl novomanželov.",
        lead: "Vhodné umiestniť napríklad ku uvítacej tabuli, na obrad pozdĺž uličky alebo pred hlavný stôl novomanželov. Obsahuje kvety ako na fotke vo Vašich požadovaných farbách.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále alebo na obrade v rámci Východného Slovenska od 6 ks vyššie alebo aj 1 ks pri objednávke nad 100 € (+ príplatok PHM).",
      },
      {
        id: "dlha-ikebana",
        title: "Dlhá ikebana",
        price: "60 €",
        unitPrice: 60,
        priceKind: "fixed",
        description: "Obsahuje svietniky aj sviečky.",
        lead: "Vhodné na hlavný stôl novomanželov. Obsahuje kvety ako na fotke vo Vašich požadovaných farbách, úzke svietniky a sviečky.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
      },
      {
        id: "padava-ikebana",
        price: "Od 50 €",
        unitPrice: 50,
        priceKind: "from",
        title: "Padavá ikebana",
        description: "Nádherný doplnok pre zvýraznenie novomanželského stola alebo pri výzdobe fotosteny či konca dlhého stola.",
        lead: "Nádherný doplnok pre zvýraznenie novomanželského stola alebo pri výzdobe fotosteny či konca dlhého stola. Cena závisí od hojnosti ikebany. Kvety podľa želania.",
      },
    ],
  },
  {
    id: "prenajom-detsky-kutik",
    title: "Detský kútik",
    text: "",
    price: "50 €",
    lead: "Detský kútik pripravíme tak, aby mali malí hostia svoj vlastný bezpečný a hravý priestor počas celej svadby.",
    offers: [
      {
        id: "detsky-kutik",
        title: "Detský kútik",
        price: "50 €",
        unitPrice: 50,
        priceKind: "fixed",
        hideQuantityField: true,
        description: "Obsahuje šmýkalku, penovú podložku, farebné stany, kocky, autíčka, bábiky, omaľovánky.",
        lead: "Obsahuje šmýkalku, penovú podložku, farebné stany, kocky, autíčka, bábiky, omaľovánky.",
        details: "Záloha za kútik je 50€. Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
      },
    ],
  },
  {
    id: "prenajom-stojany-zrkadla",
    title: "Stojany",
    text: "Dekoračné stojany, zrkadlá a výrazné prvky vhodné na uvítanie hostí, fotenie aj personalizovaný program.",
    price: "Cena individuálne",
    lead: "Stojany a zrkadlá pripravíme ako výrazné dekoračné prvky, ktoré vyniknú pri vstupe, obrade aj počas fotenia.",
    coverOfferId: "stojan-vlna",
    offers: [
      {
        id: "stojan-vlna",
        title: "Dvojitá maxi vlna",
        price: "170 €",
        unitPrice: 170,
        priceKind: "fixed",
        hideQuantityField: true,
        description: "Nežný a nádherný doplnok priestoru alebo obradu s možnosťou doplniť ho honosnými ikebanami.",
        lead: "Nežný a nádherný doplnok priestoru alebo obradu. Možnosť doplniť aj honosnými ikebanami pre wau efekt. Cena zahŕňa stojan aj závesy ako na fotografii.",
        details: "Vhodný ako výrazný prvok obradu, pri vstupe do sály alebo za hlavným stolom novomanželov.",
      },
      {
        id: "stojan-oval-s-bocnymi-vlnami",
        title: "Vlna s bočnými vlnami",
        price: "110 €",
        unitPrice: 110,
        priceKind: "fixed",
        hideQuantityField: true,
        description: "Oválny stojan s vlnovým návlekom a bočnými vlnami s návlekmi.",
        lead: "Obsahuje vlnový návlek a bočné vlny s návlekom. Nádherne vynikne pri vchode, za novomanželmi alebo na obrade.",
        details: "Výrazný, no stále jemný detail, ktorý priestor elegantne zarámuje.",
      },
      {
        id: "stojan-oval-s-vlnovym-navlekom",
        title: "Ovál Vlna",
        price: "50 €",
        unitPrice: 50,
        priceKind: "fixed",
        hideQuantityField: true,
        description: "Cena 50 € zahŕňa čistý stojan s vlnovým návlekom. S kvetmi a mašľami s perlami ako na fotografii stojí 65 €.",
        lead: "Cena 50 € zahŕňa čistý stojan s vlnovým návlekom. S kvetmi a mašľami s perlami ako na fotografii stojí 65 €.",
      },
      {
        id: "stojan-2x2m",
        title: "Fotostena 2x2m",
        price: "Od 70 €",
        unitPrice: 70,
        priceKind: "from",
        hideQuantityField: true,
        description: "Romantický stojan vhodný ako fotostena alebo na obrad.",
        lead: "Romantický stojan vhodný ako fotostena alebo na obrad. Cena závisí od počtu závesov potrebných na vytvorenie Vašej predstavy. Na fotografii sú dva závesy navyše pre luxusný efekt (príplatok za jeden záves je 10 €).",
        details: "Počet závesov a výsledný vzhľad prispôsobíme priestoru a štýlu vašej svadby.",
      },
      {
        id: "fotostena-s-vlastnym-bannerom",
        title: "Fotostena s vlastným bannerom",
        price: "90 €",
        unitPrice: 90,
        priceKind: "fixed",
        hideQuantityField: true,
        hideImage: true,
        description: "Fotostena s vlastným bannerom.",
      },
      {
        id: "fotostena-na-eventy",
        title: "Fotostena na eventy",
        price: "80 €",
        unitPrice: 80,
        priceKind: "fixed",
        hideQuantityField: true,
        hideImage: true,
        description: "Fotostena na eventy.",
      },
      {
        id: "srdcovy-stojan",
        title: "Srdce",
        price: "50 €",
        unitPrice: 50,
        priceKind: "fixed",
        hideQuantityField: true,
        description: "Čistý zlatý stojan, ktorý krásne vynikne na obrade alebo za hlavným stolom.",
        lead: "Cena je za čistý zlatý stojan, ktorý krásne vynikne na obrade alebo za hlavným stolom. Taktiež sa môže použiť ako fotostena. Možnosť pokrytia hebkými štólami pre luxusný efekt +20 € a pridania kvetov na rám podľa množstva kvetov od 10 €.",
        details: "Možnosť osobného odberu, zaslania iba čistého stojanu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
      },
      {
        id: "stojace-tyce-s-balonmi",
        title: "Uvítacie tyče s balónmi",
        price: "50 €",
        unitPrice: 50,
        priceKind: "fixed",
        description: "V cene sú zahrnuté aj balóny.",
        lead: "V cene sú zahrnuté aj balóny. Vhodné pre vstup do sály.",
        details: "Možnosť osobného odberu, zaslania alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
      },
    ],
  },
  {
    id: "prenajom-vazy-svietniky",
    title: "Vázy a svietniky",
    text: "",
    price: "Cena individuálne",
    lead: "Vázy a svietniky vyberáme tak, aby prirodzene doplnili prestretie stolov a podčiarkli jemný svadobný charakter.",
    offers: [
      {
        id: "vysoke-svietniky",
        title: "Úzky svietnik",
        price: "1,80 €",
        unitPrice: 1.8,
        priceKind: "fixed",
        description: "Elegantne vytiahnu prestretie do výšky a dodajú mu slávnostný lesk.",
        lead: "Elegantne vytiahnu prestretie do výšky a dodajú mu slávnostný lesk. Na výber zlaté, strieborné alebo číre podľa požiadavky. Cena je bez sviečok. Cena vysokej sviečky je 0,70 €/ks.",
        details: "Možnosť osobného odberu, zaslania alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
      },
      {
        id: "presklenny-svietnik",
        title: "Presklenný svietnik",
        price: "2 €",
        unitPrice: 2,
        priceKind: "fixed",
        hideImage: true,
        description: "Presklenný svietnik.",
      },
      {
        id: "champagne-svietniky",
        title: "Champagne svietnik",
        price: "1,80 €",
        unitPrice: 1.8,
        priceKind: "fixed",
        description: "Jemne odrážajú svetlo sviečok a dodajú stolom mäkký romantický lesk. Slúžia pre plávajúce sviečky, ktoré sú započítané v cene.",
        lead: "Jemne odrážajú svetlo sviečok a dodajú stolom mäkký romantický lesk. Slúžia pre plávajúce sviečky, ktoré sú započítané v cene.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "dekoracna-vaza",
        title: "Dekoračná váza",
        price: "4 €",
        unitPrice: 4,
        priceKind: "fixed",
        hideImage: true,
        description: "Dekoračná váza.",
      },
      {
        id: "dekoracna-vaza-so-strapcami",
        title: "Dekoračná váza so strapcami",
        price: "6 €",
        unitPrice: 6,
        priceKind: "fixed",
        hideImage: true,
        description: "Dekoračná váza so strapcami.",
      },
      {
        id: "vysoke-vazy",
        title: "Vysoká váza zo skla",
        price: "2,50 €",
        unitPrice: 2.5,
        priceKind: "fixed",
        description: "Krásne otvoria priestor na vyššie aranžmány a pôsobia vzdušne aj noblesne.",
        lead: "Krásne otvoria priestor na vyššie aranžmány a pôsobia vzdušne aj noblesne.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "uzke-vazy",
        title: "Malá váza zo skla",
        price: "1 €",
        unitPrice: 1,
        priceKind: "fixed",
        description: "Sú ideálne na jemné detaily, ktoré doladia stôl bez toho, aby ho vizuálne preťažili.",
        lead: "Sú ideálne na jemné detaily, ktoré doladia stôl bez toho, aby ho vizuálne preťažili.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "jednostlpova-vaza",
        title: "Jednostĺpová váza",
        price: "10 €",
        unitPrice: 10,
        priceKind: "fixed",
        description: "Jednostĺpová váza na svadobnú výzdobu. Vhodná na uloženie ikebany.",
      },
      {
        id: "stvorstlpova-vaza",
        title: "Štvorstĺpová váza",
        price: "15 €",
        unitPrice: 15,
        priceKind: "fixed",
        description: "Štvorstĺpová váza na svadobnú výzdobu. Vhodná na uloženie ikebany.",
      },
    ],
  },
  {
    id: "prenajom-ostatne",
    title: "Ostatné",
    text: "",
    price: "Cena individuálne",
    lead: "Ak chcete doplniť svadbu o ďalšie efektné alebo praktické kúsky, radi vyskladáme prenájom aj podľa vašej predstavy.",
    offers: [
      {
        id: "champagne-tower",
        title: "Champagne tower",
        price: "Od 1,80 €",
        unitPrice: 1.8,
        priceKind: "from",
        description: "Efektná champagne veža vytvorí moment, na ktorý si hostia spomenú ešte dlho.",
        lead: "Efektná champagne veža vytvorí moment, na ktorý si hostia spomenú ešte dlho. Cena za jeden pohár je 1,80€ a najmenšia veža sa skladá zo 14 pohárov. Možnosť vyskladať do 50 pohárov.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "behun-stola",
        title: "Behúň / štóla",
        price: "Od 2,50 €",
        unitPrice: 2.5,
        priceKind: "from",
        description: "Jemne zmäkčí prestretie a prepojí celú výzdobu do elegantného celku. Máme na výber modrú, zelenú, ružovú, béžovú, bielu, perličkovú.",
        lead: "Jemne zmäkčí prestretie a prepojí celú výzdobu do elegantného celku. Máme na výber modrú, zelenú, ružovú, béžovú, bielu, perličkovú.",
        details: "Možnosť osobného odberu, zaslania alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "lampase",
        title: "Lampáše",
        price: "Od 3 €",
        unitPrice: 3,
        priceKind: "from",
        description: "Lampáše vytvoria teplú atmosféru a krásne vyniknú pri obrade, uvítaní alebo pri iných detailoch výzdoby.",
        lead: "Lampáše vytvoria teplú atmosféru a krásne vyniknú pri obrade, uvítaní alebo pri iných detailoch výzdoby.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "drevene-boxy",
        title: "Drevené boxy",
        price: "2 €",
        unitPrice: 2,
        priceKind: "fixed",
        description: "Drevené boxy dodajú aranžmánu príjemný rustikálny charakter a zároveň prakticky usporiadajú detaily. Vhodné na cigar bar, rekvizity a iné.",
        lead: "Drevené boxy dodajú aranžmánu príjemný rustikálny charakter a zároveň prakticky usporiadajú detaily. Vhodné na cigar bar, rekvizity a iné.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
      {
        id: "capovacie-stanice",
        title: "Čapovacie stanice",
        price: "Od 15 €",
        unitPrice: 15,
        priceKind: "from",
        description: "Čapovacie stanice vytvoria výrazný servisný detail a dodajú hostine uvoľnený, premyslený charakter.",
        lead: "Čapovacie stanice pripravíme ako praktický aj efektný prvok, ktorý sa hodí na welcome drink, miešané nápoje aj ďalšie občerstvenie podľa štýlu vašej svadby. K dispozícii dvojitá čapovacia stanica s objemom 2x4L za 20 € a jedna čapovacia stanica s objemom 5,5L za 15 €.",
        details: "Možnosť osobného odberu alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100€ (+ príplatok PHM).",
      },
    ],
  },
];

const KIDS_ID = "prenajom-detsky-kutik";
const OTHER_ID = "prenajom-ostatne";

// Kids corner has no category of its own: its offer lives under "Ostatné".
export const FOLDED_CATEGORIES: RentalCategory[] = (() => {
  const kids = RENTAL_CATEGORIES.find((c) => c.id === KIDS_ID);
  return RENTAL_CATEGORIES.filter((c) => c.id !== KIDS_ID).map((c) =>
    c.id === OTHER_ID && kids
      ? {
          ...c,
          offers: [...c.offers, ...kids.offers.map((o) => ({ ...o, imageCategoryId: KIDS_ID }))],
        }
      : c,
  );
})();

type ActiveRental = {
  category: RentalCategory;
  offer: RentalOffer | null;
};

const TILE_VARIANTS = ["mist", "sky", "sand", "pearl"] as const;

function getTileVariant(index: number) {
  return TILE_VARIANTS[index % TILE_VARIANTS.length];
}

export function rentalCategoryCover(category: RentalCategory) {
  const offer =
    category.offers.find((item) => item.id === category.coverOfferId) ??
    category.offers.find((item) => !item.hideImage) ??
    category.offers[0];
  return rentalImage(offer.imageCategoryId ?? category.id, offer.id, category.title);
}

// Tiles + detail modal (cart kind "rentals") for one rental category.
export default function RentalItems({ category }: { category: RentalCategory }) {
  const { addSelection: onSelectRental } = useSelections();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [ovalStandWithAccessories, setOvalStandWithAccessories] = useState(false);

  const activeRental = useMemo<ActiveRental | null>(() => {
    if (!openKey) return null;

    if (category.id === openKey) return { category, offer: null };
    const offer = category.offers.find((item) => `${category.id}:${item.id}` === openKey);
    return offer ? { category, offer } : null;
  }, [category, openKey]);

  const activeRentalBodyText =
    activeRental?.offer?.text ?? (!activeRental?.offer ? activeRental?.category.text : "");
  const activeRentalDetails =
    activeRental?.offer?.details ?? activeRental?.category.details ?? "";
  const isOvalStand = activeRental?.offer?.id === "stojan-oval-s-vlnovym-navlekom";
  const isPlainOvalStand = isOvalStand && !ovalStandWithAccessories;
  const isDecoratedOvalStand = isOvalStand && ovalStandWithAccessories;
  const activeRentalTitle = isDecoratedOvalStand
    ? "Ovál Vlna s doplnkami"
    : activeRental?.offer?.title ?? activeRental?.category.title ?? "";
  const activePriceLabel = isDecoratedOvalStand ? "65 €" : activeRental?.offer?.price ?? activeRental?.category.price ?? "";
  const activeUnitPrice = isDecoratedOvalStand ? 65 : activeRental?.offer?.unitPrice ?? null;
  const activeRentalImages = activeRental
    && !activeRental.offer?.hideImage
    ? rentalDetailImages(
        activeRental.offer?.imageCategoryId ?? activeRental.category.id,
        activeRental.offer?.id ?? activeRental.category.id.replace(/^prenajom-/, ""),
        activeRentalTitle
      )
    : [];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (openKey) {
      document.body.classList.add("modal-open");
      closeButtonRef.current?.focus();
    } else {
      document.body.classList.remove("modal-open");
      lastTriggerRef.current?.focus();
    }
  }, [openKey]);

  useEffect(() => {
    if (!openKey) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenKey(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openKey]);

  useEffect(() => {
    setQuantity(1);
  }, [openKey]);

  function openDetail(category: RentalCategory, offer: RentalOffer, button: HTMLButtonElement) {
    lastTriggerRef.current = button;
    setOvalStandWithAccessories(false);
    setOpenKey(`${category.id}:${offer.id}`);
  }

  function handleCta() {
    if (activeRental && activeRental.offer) {
      onSelectRental({
        kind: "rentals",
        id: isPlainOvalStand ? `${activeRental.offer.id}-bez-doplnkov` : activeRental.offer.id,
        name: activeRentalTitle,
        quantity: normalizeQuantity(quantity),
        unitLabel: activeRental.offer.unitLabel ?? "ks",
        priceLabel: activePriceLabel,
        unitPrice: activeUnitPrice,
        priceKind: activeRental.offer.priceKind ?? "individual",
      });
    }
    setOpenKey(null);
  }

  return (
    <>
      {category.text && <p className="rental-group-text">{category.text}</p>}
      <div className="showcase-grid showcase-grid-rental">
        {category.offers.map((offer, offerIndex) => (
          <ShowcaseTile
            key={offer.id}
            eyebrow={category.title}
            title={offer.title}
            description={offer.description ?? offer.lead ?? category.lead}
            meta={offer.price ?? category.price}
            variant={getTileVariant(offerIndex)}
            image={offer.hideImage ? undefined : rentalImage(offer.imageCategoryId ?? category.id, offer.id, offer.title)}
            featured={offerIndex === 0}
            onClick={(event) => {
              openDetail(category, offer, event.currentTarget);
            }}
          />
        ))}
      </div>
      {category.note ? <p className="rental-group-note">{category.note}</p> : null}
      {mounted && activeRental && createPortal(
        <div className="rental-modal" role="dialog" aria-modal="true" aria-labelledby="rental-modal-name">
          <div className="rental-modal-backdrop" onClick={() => setOpenKey(null)} />
          <div className="rental-modal-dialog">
            <button
              ref={closeButtonRef}
              type="button"
              className="rental-modal-close"
              aria-label="Zavrieť detail prenájmu"
              onClick={() => setOpenKey(null)}
            >
              &times;
            </button>

            <div className="rental-modal-badge">Prenájom</div>
            <div className="rental-modal-head">
              <div className="rental-modal-category">{activeRental.category.title}</div>
              <div className="rental-modal-name" id="rental-modal-name">
                {activeRentalTitle}
              </div>
              <div className="rental-modal-price">{activePriceLabel}</div>
            </div>

            {isOvalStand ? (
              <div className="service-variant-picker" role="group" aria-label="Vyhotovenie oválneho stojana">
                <button
                  type="button"
                  className={`service-variant-chip${ovalStandWithAccessories ? " active" : ""}`}
                  aria-pressed={ovalStandWithAccessories}
                  onClick={() => setOvalStandWithAccessories(true)}
                >
                  S doplnkami <span>(65 €)</span>
                </button>
                <button
                  type="button"
                  className={`service-variant-chip${ovalStandWithAccessories ? "" : " active"}`}
                  aria-pressed={!ovalStandWithAccessories}
                  onClick={() => setOvalStandWithAccessories(false)}
                >
                  Bez doplnkov <span>(50 €)</span>
                </button>
              </div>
            ) : null}

            <div className="rental-modal-top">
              <div className="rental-modal-summary">
                <p className="rental-modal-lead">
                  {activeRental.offer?.lead ?? activeRental.offer?.description ?? activeRental.category.lead}
                </p>
                {activeRentalBodyText && activeRentalBodyText !== (activeRental.offer?.lead ?? activeRental.offer?.description ?? activeRental.category.lead) ? (
                  <div className="rental-modal-section">
                    <h3>O položke</h3>
                    <p>{activeRentalBodyText}</p>
                  </div>
                ) : null}
              </div>
              <ModalImageGallery images={activeRentalImages} label={activeRentalTitle} />
            </div>

            <div className="rental-modal-body">
              {activeRentalDetails ? (
                <div className="rental-modal-section">
                  <h3>Podrobnosti</h3>
                  <p>{activeRentalDetails}</p>
                </div>
              ) : null}
            </div>

            <div className="rental-modal-actions">
              <div className="modal-selection-tools">
                <span className="rental-modal-note">
                  Máte záujem o tento prenájom? Napíšte nám a pripravíme ho podľa vašej predstavy.
                </span>
                <div className="modal-selection-inline">
                  {!activeRental.offer?.hideQuantityField ? (
                    <QuantityInput label="Počet" value={quantity} onChange={setQuantity} />
                  ) : null}
                  <div className="modal-price-preview">
                    <span>Cena</span>
                    <strong>
                      {activeUnitPrice == null
                        ? activePriceLabel
                        : `${activeRental.offer?.priceKind === "from" ? "od " : ""}${(activeUnitPrice * quantity).toLocaleString("sk-SK", {
                            minimumFractionDigits: Number.isInteger(activeUnitPrice * quantity) ? 0 : 2,
                            maximumFractionDigits: 2,
                          })} €`}
                    </strong>
                  </div>
                </div>
              </div>
              <button type="button" className="btn-p" onClick={handleCta}>
                Vybrať
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
