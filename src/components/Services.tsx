"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { normalizeQuantity, type PriceKind } from "@/components/contactSelection";
import { useSelections } from "@/components/SelectionProvider";
import { createPortal } from "react-dom";
import ModalImageGallery from "@/components/ModalImageGallery";
import QuantityInput from "@/components/QuantityInput";
import ShowcaseTile from "@/components/ShowcaseTile";
import { serviceDetailImages, serviceImage } from "@/data/imageAssets";

export type ServiceItem = {
  id: string;
  name: string;
  price: string;
  unitPrice: number | null;
  priceKind: PriceKind;
  unitLabel?: string;
  hideQuantityField?: boolean;
  description: string;
  details?: string[];
  modalSectionTitle?: string;
  modalDescription?: string;
  modalDetails?: string[];
  modalAbout?: string;
  category: "Doplnky na mieru" | "Doplnky pre hostí";
  imageId?: string;
  variants?: ServiceItem[];
};

export const CUSTOM_SERVICES: ServiceItem[] = [
  {
    id: "uvitacie-tabule-a-zasadaci-poriadok",
    name: "Uvítacie prvky a zasadací poriadok",
    price: "Od 25 €",
    unitPrice: null,
    priceKind: "from",
    description: "Uvítací banner, tabuľa, zrkadlo a rôzne zasadacie poriadky, ktoré hostí privítajú a navedú k stolu.",
    modalDescription: "Vyberte si z uvítacích tabúľ, bannera, zrkadla alebo zasadacieho poriadku v obraze, na tabuli či visiaceho.",
    modalDetails: [],
    imageId: "uvitacia-latka",
    variants: [
    {
      id: "uvitacia-tabula",
      name: "Uvítacia tabuľa / zasadací",
      price: "35 €",
      unitPrice: 35,
      priceKind: "fixed",
      hideQuantityField: true,
      description: "Uvítacia tabuľa vytvorí krásny prvý dojem a hneď pri príchode naladí hostí na atmosféru svadby.",
      modalDescription: "Uvítacia tabuľa vytvorí krásny prvý dojem a hneď pri príchode privíta hostí. Vytvára sa v štýle vašej svadby a vašich farieb. Takisto platí pre zasadací poriadok, vieme ho vyrobiť podľa Vašich predstáv. Cena zahŕňa aj prenajatý stojan, ktorý vieme vyzdobiť za malý príplatok behúňom, tylom, kvetmi.",
      modalDetails: [],
      modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
      category: "Doplnky na mieru",
    },
    {
      id: "uvitacia-latka",
      name: "Uvítací banner",
      price: "45 €",
      unitPrice: 45,
      priceKind: "fixed",
      hideQuantityField: true,
      description: "Uvítací banner pôsobí mäkko, romanticky a veľmi pekne vynikne pri vstupe alebo fotení.",
      modalDescription: "Uvítací banner pôsobí romanticky a výrazne vynikne pri vstupe, obrade aj svadobnom fotení. Obsahuje personalizovanú látku s prenajatým stojanom a mašličkami.",
      modalDetails: [],
      modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
      category: "Doplnky na mieru",
    },
    {
      id: "zrkadlo-s-menami-a-textom",
      name: "Zrkadlo s Vašimi textami",
      price: "35 €",
      unitPrice: 35,
      priceKind: "fixed",
      hideQuantityField: true,
      description: "V cene sú zahrnuté aj Vaše personalizované údaje.",
      modalDescription: "V cene sú zahrnuté aj Vaše personalizované údaje ako mená, dátum a text.",
      modalAbout: "Možnosť osobného odberu, zaslania alebo dopravy s našim aranžmánom v sále v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
      category: "Doplnky na mieru",
    },
    {
      id: "zasadaci-poriadok-v-obraze",
      name: "Uvítací obraz / zasadací",
      price: "25 €",
      unitPrice: 25,
      priceKind: "fixed",
      hideQuantityField: true,
      description: "Zasadací poriadok v ráme s Vašimi menami a farebnosťou dňa.",
      modalDescription: "",
      modalDetails: [
        "Na drevenom stojane: 25 €",
        "Na bielom vysokom stojane: 25 €",
      ],
      modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
      category: "Doplnky na mieru",
    },
    {
      id: "zasadaci-poriadok-na-tabuli",
      name: "Zasadací poriadok na tabuli",
      price: "30 €",
      unitPrice: 30,
      priceKind: "fixed",
      hideQuantityField: true,
      description: "Veľký zasadací poriadok na tabuli s bielym vysokým stojanom.",
      modalDescription: "Prehľadný zasadací poriadok na veľkej tabuli, ktorý hostom hneď ukáže cestu k ich stolu.",
      modalDetails: [],
      modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
      category: "Doplnky na mieru",
    },
    {
      id: "zasadaci-poriadok-visiaci",
      name: "Zasadací poriadok visiaci",
      price: "45 €",
      unitPrice: 45,
      priceKind: "fixed",
      hideQuantityField: true,
      description: "Zasadací poriadok zavesený na bielom ráme s jemnou látkou.",
      modalDescription: "Zasadací poriadok visiaci na bielom ráme s jemnou látkou je výrazný dekoračný prvok vstupu do sály.",
      modalDetails: [],
      modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
      category: "Doplnky na mieru",
    },
    ],
    category: "Doplnky na mieru",
  },
  {
    id: "pozvanky",
    name: "Pozvánky",
    price: "Od 0,40 €",
    unitPrice: 0.4,
    priceKind: "from",
    description: "Pozvánky navrhujeme tak, aby už pri prvom pohľade vystihli štýl, náladu a charakter vašej svadby.",
    modalDescription: "Svadobné pozvánky pripravíme v štýle vašej svadby tak, aby ladili s témou, farbami aj celkovou atmosférou dňa.",
    modalDetails: [
      "Bez zdobenia: 0,40€/ks",
      "Zdobené perličkami alebo čipkou naokolo: 0,50€/ks",
      "Čistá obálka: +0,20€/ks",
      "Personalizovaná obálka s iniciálkami: +0,70€/ks",
      "Pečiatky na zavretie obálky sú v cene",
    ],
    modalSectionTitle: "Podrobnosti",
    modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "menovky",
    name: "Menovky",
    price: "Od 0,25 €",
    unitPrice: 0.25,
    priceKind: "from",
    description: "Jemné menovky doladia prestretie stolov a vytvoria osobnejší dojem pre každého hosťa.",
    modalDescription: "Menovky vieme pripraviť v rôznych formách tak, aby doplnili prestretie stolov a vizuálne zapadli do vašej svadobnej témy.",
    modalDetails: [
      "Kartičkové: 0,25 €/ks",
      "Zohýbané na polovicu: 0,35 €/ks",
      "V tvare kvietka: 0,40 €/ks",
      "S fotkou hosťa: 0,50 €/ks",
    ],
    modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "menu",
    name: "Menu",
    price: "Od 0,60 €",
    unitPrice: 0.6,
    priceKind: "from",
    description: "Menu.",
    category: "Doplnky na mieru",
  },
  {
    id: "menu-s-menovkou",
    name: "Menu s menovkou / karta",
    price: "0,90 €/ks",
    unitPrice: 0.9,
    priceKind: "fixed",
    description: "Menu s menovkou spojí jedálny lístok a meno hosťa do jedného zladeného doplnku na stôl.",
    modalDescription: "Menu s menovkou pripravíme vo farbách a štýle vašej udalosti. Cena je za 1 ks.",
    category: "Doplnky na mieru",
  },
  {
    id: "balik-tlacovin",
    name: "Balík tlačovín",
    price: "35 €",
    unitPrice: 35,
    priceKind: "fixed",
    unitLabel: "balík",
    hideQuantityField: true,
    description: "Balík tlačovín vytvorí zladený a praktický set svadobných tlačovín, ktorý doplní výzdobu a zároveň pomôže hosťom lepšie sa zorientovať počas celého dňa.",
    modalDescription: "Balík tlačovín obsahuje zladený set svadobných tlačovín vo vašej téme svadby a farbách, ktorý hosťom uľahčí orientáciu a pekne doplní výzdobu.",
    modalDetails: [
      "Zasadací poriadok vo veľkosti A3",
      "Harmonogram svadby",
      "Čísla stolov pre každý stôl",
      "Menu pre každý stôl",
      "Vtipné fakty o novomanželoch pre každý stôl",
      "Informačné tabuľky pre sladký bar, slaný bar, knihu hostí a detský kútik",
      "Možnosť doplniť karty do fotokútika s vašimi alebo našimi vtipnými hláškami: +0,40 €/ks",
    ],
    modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "cisla-stolov",
    name: "Čísla stolov",
    price: "Od 10 €",
    unitPrice: 10,
    priceKind: "from",
    description: "Čísla stolov.",
    category: "Doplnky na mieru",
  },
  {
    id: "servitky",
    name: "Servítky",
    price: "0,80 €",
    unitPrice: 0.8,
    priceKind: "fixed",
    description: "Servítky vieme doladiť tak, aby pôsobili elegantne a prirodzene zapadli do celého prestretia.",
    modalDescription: "Personalizované servítky jemne doplnia prestretie a prepoja svadobné detaily do jedného vizuálneho celku. Servítky sú potlačené Vašimi iniciálkami.",
    modalDetails: [],
    modalAbout: "Minimálny odber je 30ks. Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "kniha-hosti",
    name: "Kniha hostí",
    price: "15 €",
    unitPrice: 15,
    priceKind: "fixed",
    hideQuantityField: true,
    description: "Kniha hostí vytvorí krásny priestor na odkazy, priania a spomienky od vašich blízkych.",
    modalDescription: "Kniha hostí je krásnou spomienkou na svadobný deň a ponúka priestor na odkazy, priania aj milé slová od vašich blízkych. Kniha má čisté strany a obsahuje personalizovanú prednú časť s Vašimi menami a dátumom svadby.",
    modalDetails: [],
    modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "box-na-obalky",
    name: "Box na obálky",
    price: "5 €",
    unitPrice: 5,
    priceKind: "from",
    hideQuantityField: true,
    description: "Dekoratívny box na obálky je praktický detail, ktorý zároveň pôsobí elegantne a usporiadane.",
    modalDescription: "Box na obálky je praktický aj dekoratívny prvok, ktorý pekne doplní svadobný stôl a zároveň udrží obálky na jednom mieste. Cena je za čistý box ako na fotke. Cena pre personalizovaný box s menami a zdobením je 7€.",
    modalDetails: [],
    modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "dekorativne-obalky",
    name: "Dekoratívne obálky",
    price: "0,70 €",
    unitPrice: 0.7,
    priceKind: "fixed",
    description: "Dekoratívne obálky.",
    category: "Doplnky na mieru",
  },
  {
    id: "strom-na-platne",
    name: "Strom na plátne",
    price: "20 €",
    unitPrice: 20,
    priceKind: "fixed",
    hideQuantityField: true,
    description: "Strom na plátne je jemná a osobná pamiatka, do ktorej hostia zanechajú svoj vlastný odtlačok.",
    modalDescription: "Strom na plátne ostane po svadbe ako krásna osobná spomienka, do ktorej hostia zanechajú svoj odtlačok. Farby sú podľa želania a v cene je aj prenajatý stojan.",
    modalDetails: [],
    modalAbout: "Finálny dizajn Vám pošleme do 3 dní. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky na mieru",
  },
  {
    id: "naramky",
    name: "Náramky",
    price: "0,60 €/ks",
    unitPrice: 0.6,
    priceKind: "fixed",
    description: "Personalizované náramky doladia svadbu milým detailom s vašimi iniciálkami, menami alebo dátumom.",
    modalDescription: "Náramky pripravíme vo farbe vašej svadby a doplníme ich personalizovanou potlačou podľa vašej predstavy.",
    modalDetails: [],
    modalAbout: "Farebnosť a potlač náramkov prispôsobíme vašej svadbe. Cena za jeden personalizovaný náramok je 0,60 €.",
    category: "Doplnky na mieru",
  },
  {
    id: "zasadaci-poriadok-luxury",
    name: "Zasadací poriadok luxury",
    price: "55 €",
    unitPrice: 55,
    priceKind: "fixed",
    hideQuantityField: true,
    description: "Prvok, ktorý nie je všade a pôsobí elegantne a výnimočne.",
    modalDescription: "Cena obsahuje stojany s návlekmi a zasadacie poriadky. Cena neobsahuje kvetinové ikebany. Ikebana 25 €/1 ks.",
    category: "Doplnky na mieru",
  },
  {
    id: "uvitacia-latka-s-fotkami",
    name: "Uvítací banner s fotkami",
    price: "55 €",
    unitPrice: 55,
    priceKind: "fixed",
    hideQuantityField: true,
    description: "Nádherný personalizovaný prvok, ktorý vám ostáva a hostí prekvapí.",
    category: "Doplnky na mieru",
  },
  {
    id: "champagne-stena",
    name: "Champagne stena",
    price: "70 €",
    unitPrice: 70,
    priceKind: "fixed",
    hideQuantityField: true,
    description: "Efektná stena na poháre so sektom, ktorá hostí privíta a pekne zdobí priestor.",
    category: "Doplnky na mieru",
  },
  {
    id: "vyzdoba-vchodu",
    name: "Výzdoba vchodu",
    price: "50 €",
    unitPrice: 50,
    priceKind: "fixed",
    hideQuantityField: true,
    description: "Obsahuje štólu, jednoduché kvety a sviečky. Možnosť aj koberca, cena podľa metráže.",
    category: "Doplnky na mieru",
  },
  {
    id: "klubove-taniere",
    name: "Klubové strieborné taniere",
    price: "2 €",
    unitPrice: 2,
    priceKind: "fixed",
    unitLabel: "ks",
    description: "",
    category: "Doplnky na mieru",
  },
  {
    id: "svetielka",
    name: "Svetielka",
    price: "10 €",
    unitPrice: 10,
    priceKind: "fixed",
    description: "Svetielka.",
    category: "Doplnky na mieru",
  },
];

export const GUEST_SERVICES: ServiceItem[] = [
  {
    id: "prstenec-diamond",
    name: "Prstenec Diamond",
    price: "2,20 €/ks",
    unitPrice: 2.2,
    priceKind: "fixed",
    description: "Ozdobný prstenec na servítku s brúseným detailom.",
    modalDescription: "Prstenec Diamond je ozdobný krúžok na servítku s brúseným detailom. Cena je za 1 ks.",
    category: "Doplnky pre hostí",
  },
  {
    id: "cigar-bar",
    name: "Cigar bar",
    price: "Od 90 €",
    unitPrice: 90,
    priceKind: "from",
    description: "Cigar bar je štýlový doplnok, ktorý vytvorí výrazný zážitok najmä pre mužov.",
    modalDescription: "Cigar bar je štýlový doplnok, ktorý vytvorí výrazný zážitok najmä pre chlapov na svadbe, pri príprave ženícha alebo na rozlúčke so slobodou. Obsahuje drevenú krabičku s potrebným príslušenstvom, personalizované cigary za 15 €/ks s možnosťou prenajatia čapovacieho sudu 1 l v cene 10 €. Ponúkame aj personalizovaný popolník na cigary v cene 15 €.",
    modalDetails: [],
    modalAbout: "Minimálny odber cigár je 6 ks. Počet cigár zadajte nižšie. Doba doručenia je 5 - 15 pracovných dní pre cigary, krabičku a príslušenstvo. Malý čapovací sud iba osobný odber alebo náš dovoz na miesto v rámci Východného Slovenska pri objednávke nad 100 € (+ príplatok PHM).",
    category: "Doplnky pre hostí",
  },
  {
    id: "omalovanky",
    name: "Omaľovánky",
    price: "4 €",
    unitPrice: 4,
    priceKind: "fixed",
    description: "Omaľovánky sú jednoduchý, ale veľmi obľúbený doplnok, ktorý zabaví deti počas svadobného dňa.",
    modalDescription: "Omaľovánky s menom dieťatka vytvoria milú spomienku a zároveň deti zabavia počas svadobného dňa aj ďalších príležitostí. Omaľovánka má meno dieťatka pre krajšiu spomienku a je možnosť pridať aj ceruzky za +0,50 €.",
    modalDetails: [],
    modalAbout: "Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky pre hostí",
  },
  {
    id: "vejare",
    name: "Vejáre",
    price: "1,80 €",
    unitPrice: 1.8,
    priceKind: "fixed",
    description: "Vejáre sú pekný aj praktický detail, ktorý hostia ocenia najmä počas teplých letných svadieb.",
    modalDescription: "Vejáre sú elegantný a praktický doplnok, ktorý hostia ocenia najmä počas teplých dní, no hodia sa aj na ďalšie oslavy.",
    modalDetails: [],
    modalAbout: "Minimálny odber je 8 ks. Vhodné aj na rozlúčku so slobodou alebo iné príležitosti. Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky pre hostí",
  },
  {
    id: "okuliare",
    name: "Okuliare",
    price: "10 €/balík",
    unitPrice: 10,
    priceKind: "fixed",
    unitLabel: "balík",
    hideQuantityField: true,
    description: "Okuliare sú hravý doplnok, ktorý vie oživiť fotenie, fotokútik aj spontánnu zábavu hostí.",
    modalDescription: "Okuliare prinesú do fotenia a svadobnej zábavy hravosť, farbu a uvoľnenú atmosféru. Obsahujú balík okuliarov v 2 požadovaných farbách (2x8ks) s vtipnými nápismi. Každá ďalšia farba s počtom 8ks za +5€.",
    modalDetails: [],
    modalAbout: "Doba doručenia je 5 až 15 pracovných dní.",
    category: "Doplnky pre hostí",
  },
  {
    id: "domaci-med",
    name: "Mini medík domáci",
    price: "2 €",
    unitPrice: 2,
    priceKind: "fixed",
    description: "Domáci med je milá a vkusná pozornosť pre hostí, ktorá pôsobí osobne a srdcom.",
    modalDescription: "Mini medík domáci je chutný a osobný darček pre hostí, ktorý pekne doplní svadobný stôl aj výslužku. Obsahuje personalizovanú etiketu, včielku, vrecúško a lyžičku k medu.",
    modalDetails: [],
    modalAbout: "Minimálny odber je 30 ks. Doba doručenia je 5 až 20 pracovných dní podľa počtu kusov.",
    category: "Doplnky pre hostí",
  },
  {
    id: "flasticky",
    name: "Mini fľaštičky",
    price: "0,70 €/ks",
    unitPrice: 0.7,
    priceKind: "fixed",
    description: "Mini fľaštičky s doplnkami a vrchnáčikom podľa výberu Vám pošleme pripravené na naplnenie.",
    modalDescription: "Ponúkame fľaštičky s doplnkami, ako sú mašľa, stuha a personalizovaná nálepka. Vrchnáčiky si môžete vybrať v zlatej, striebornej alebo čiernej farbe. Takto pripravené fľaštičky Vám vieme odoslať a Vy si ich už len naplníte. Cena je za 1 ks.",
    modalDetails: [],
    modalAbout: "Minimálny odber je 30 ks. Doba doručenia je 5 až 20 pracovných dní podľa počtu kusov.",
    category: "Doplnky pre hostí",
  },
];

const ALL_SERVICES = [...CUSTOM_SERVICES, ...GUEST_SERVICES].flatMap((item) => [item, ...(item.variants ?? [])]);

export function serviceCover(item: ServiceItem) {
  return serviceImage(item.category, item.imageId ?? item.id, item.name);
}

const TILE_VARIANTS = ["sky", "sand", "pearl", "mist"] as const;

function getTileVariant(index: number) {
  return TILE_VARIANTS[index % TILE_VARIANTS.length];
}

function formatModalDetail(detail: string) {
  return /[.!?]$/.test(detail) ? detail : `${detail}.`;
}

type ServiceItemsProps = {
  items: ServiceItem[];
  eyebrow: string;
  afterSelect?: "contact" | "stay";
};

// Tiles + detail modal (cart kind "services") for a list of add-on services.
export default function ServiceItems({ items, eyebrow, afterSelect = "contact" }: ServiceItemsProps) {
  const router = useRouter();
  const { addSelection: onSelectService } = useSelections();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [quantity, setQuantity] = useState(1);
  const [variantId, setVariantId] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeGroup = openId ? ALL_SERVICES.find((item) => item.id === openId) ?? null : null;
  const activeService = activeGroup?.variants
    ? activeGroup.variants.find((v) => v.id === variantId) ?? activeGroup.variants[0]
    : activeGroup;
  const activeServiceImages = activeService
    ? serviceDetailImages(activeService.category, activeService.id, activeService.name)
    : [];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (openId) {
      document.body.classList.add("modal-open");
      closeButtonRef.current?.focus();
    } else {
      document.body.classList.remove("modal-open");
      lastTriggerRef.current?.focus();
    }
  }, [openId]);

  useEffect(() => {
    if (!openId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenId(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openId]);

  useEffect(() => {
    setQuantity(1);
    setVariantId(null);
  }, [openId]);

  useEffect(() => {
    setQuantity(1);
  }, [variantId]);

  function handleCta() {
    if (activeService) {
      onSelectService({
        kind: "services",
        id: activeService.id,
        name: activeService.name,
        quantity: normalizeQuantity(quantity),
        unitLabel: activeService.unitLabel ?? "ks",
        priceLabel: activeService.price,
        unitPrice: activeService.unitPrice,
        priceKind: activeService.priceKind,
      });
    }
    setOpenId(null);
    if (afterSelect === "contact") router.push("/kontakt/");
  }

  return (
    <>
      <div className="showcase-grid showcase-grid-services">
        {items.map((service, index) => (
          <ShowcaseTile
            key={service.id}
            eyebrow={eyebrow}
            title={service.name}
            description={service.description}
            meta={service.price}
            variant={getTileVariant(index)}
            image={serviceImage(service.category, service.imageId ?? service.id, service.name)}
            images={
              service.id === "uvitacie-tabule-a-zasadaci-poriadok"
                ? [
                    serviceImage(service.category, "uvitacia-latka", "Uvítací banner"),
                    serviceImage(service.category, "zasadaci-poriadok-visiaci", "Zasadací poriadok visiaci"),
                    serviceImage(service.category, "zrkadlo-s-menami-a-textom", "Zrkadlo s Vašimi textami"),
                  ]
                : undefined
            }
            featured={index === 0}
            onClick={(event) => {
              lastTriggerRef.current = event.currentTarget;
              setOpenId(service.id);
            }}
          />
        ))}
      </div>

      {mounted && activeService && createPortal(
        <div className="service-modal" role="dialog" aria-modal="true" aria-labelledby="service-modal-name">
          <div className="service-modal-backdrop" onClick={() => setOpenId(null)} />
          <div className="service-modal-dialog">
            <button
              ref={closeButtonRef}
              type="button"
              className="service-modal-close"
              aria-label="Zavrieť detail doplnku"
              onClick={() => setOpenId(null)}
            >
              &times;
            </button>

            <div className="service-modal-badge">{eyebrow}</div>
            <div className="service-modal-head">
              <div className="service-modal-name" id="service-modal-name">{activeGroup?.variants ? activeGroup.name : activeService.name}</div>
              <div className="service-modal-price">{activeService.price}</div>
            </div>

            {activeGroup?.variants ? (
              <div className="service-variant-picker" role="tablist" aria-label="Typ">
                {activeGroup.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={v.id === activeService.id}
                    className={`service-variant-chip${v.id === activeService.id ? " active" : ""}`}
                    onClick={() => setVariantId(v.id)}
                  >
                    {v.name} <span>({v.price})</span>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="service-modal-top">
              <div className="service-modal-summary">
                {(activeService.modalDescription ?? activeService.description) ? (
                  <p className="service-modal-lead">{activeService.modalDescription ?? activeService.description}</p>
                ) : null}
                {(activeService.modalDetails ?? activeService.details)?.length ? (
                  <ul className="service-modal-list service-modal-list-top">
                    {(activeService.modalDetails ?? activeService.details)?.map((detail) => (
                      <li key={detail}>{formatModalDetail(detail)}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <ModalImageGallery images={activeServiceImages} label={activeService.name} />
            </div>

            <div className="service-modal-body">
              <div className="service-modal-section">
                <h3>{activeService.modalSectionTitle ?? "Podrobnosti"}</h3>
                <p>
                  {activeService.modalAbout ?? "Tento doplnok vieme zladiť s vašou farebnosťou, štýlom aj celkovou atmosférou svadby, aby prirodzene zapadol do celého konceptu."}
                </p>
              </div>
            </div>

            <div className="service-modal-actions">
              <div className="modal-selection-tools">
                <span className="service-modal-note">
                  Máte záujem o tento doplnok? Napíšte nám a pripravíme ho podľa vašej predstavy.
                </span>
                <div className="modal-selection-inline">
                  {!activeService.hideQuantityField ? (
                    <QuantityInput label="Počet" value={quantity} onChange={setQuantity} />
                  ) : null}
                  <div className="modal-price-preview">
                    <span>Cena</span>
                    <strong>
                      {activeService.unitPrice == null
                        ? activeService.price
                        : `${activeService.priceKind === "from" ? "od " : ""}${(activeService.unitPrice * quantity).toLocaleString("sk-SK", {
                            minimumFractionDigits: Number.isInteger(activeService.unitPrice * quantity) ? 0 : 2,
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
