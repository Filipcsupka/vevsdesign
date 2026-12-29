"use client";

import { useEffect, useState, type CSSProperties } from "react";
import CategoryBanner from "@/components/CategoryBanner";
import RentalItems, { FOLDED_CATEGORIES, rentalCategoryCover, type RentalCategory } from "@/components/Gallery";
import ServiceItems, {
  CUSTOM_SERVICES,
  GUEST_SERVICES,
  serviceCover,
  type ServiceItem,
} from "@/components/Services";

type Block =
  | { type: "rental"; category: RentalCategory }
  | { type: "service"; items: ServiceItem[] };

type InventoryCategory = {
  id: string;
  title: string;
  lead: string;
  blocks: Block[];
  coverSrc: string;
  // Old deep-link ids that should open this category.
  aliases?: string[];
};

const SERVICES_BY_ID = new Map(
  [...CUSTOM_SERVICES, ...GUEST_SERVICES]
    .flatMap((item) => [item, ...(item.variants ?? [])])
    .map((item) => [item.id, item] as const),
);

function rentalBlock(id: string): Block {
  const category = FOLDED_CATEGORIES.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown rental category: ${id}`);
  return { type: "rental", category };
}

function serviceBlock(ids: string[]): Block {
  return {
    type: "service",
    items: ids.map((id) => {
      const item = SERVICES_BY_ID.get(id);
      if (!item) throw new Error(`Unknown service: ${id}`);
      return item;
    }),
  };
}

function fromRental(id: string, title?: string, aliases?: string[]): InventoryCategory {
  const block = rentalBlock(id);
  if (block.type !== "rental") throw new Error("unreachable");
  const { category } = block;
  return {
    id: category.id,
    title: title ?? category.title,
    lead: category.lead,
    blocks: [block],
    coverSrc: rentalCategoryCover(category).src,
    aliases,
  };
}

function fromServices(
  id: string,
  title: string,
  lead: string,
  ids: string[],
  aliases?: string[],
  coverId?: string,
): InventoryCategory {
  const block = serviceBlock(ids);
  if (block.type !== "service") throw new Error("unreachable");
  const coverItem = (coverId && block.items.find((item) => item.id === coverId)) || block.items[0];
  return { id, title, lead, blocks: [block], coverSrc: serviceCover(coverItem).src, aliases };
}

// One ordered list for /inventar/: rental categories and add-on services side by side.
const welcomeCategory = fromServices(
  "inventar-uvitacie-prvky",
  "Uvítacie prvky",
  "Uvítacia tabuľa, uvítací banner, zrkadlá a rôzne druhy zasadacieho poriadku.",
  [
    "zasadaci-poriadok-v-obraze",
    "uvitacia-tabula",
    "uvitacia-latka",
    "uvitacia-latka-s-fotkami",
    "zrkadlo-s-menami-a-textom",
    "zasadaci-poriadok-visiaci",
    "zasadaci-poriadok-luxury",
    "champagne-stena",
    "vyzdoba-vchodu",
  ],
  ["doplnky-na-mieru"],
  "uvitacia-latka",
);

const standsCategory = fromRental("prenajom-stojany-zrkadla");
const standsBlock = standsCategory.blocks[0];
if (standsBlock.type === "rental") {
  welcomeCategory.blocks.push({
    type: "rental",
    category: {
      ...standsBlock.category,
      title: welcomeCategory.title,
      text: "",
      offers: standsBlock.category.offers.filter((offer) => offer.id === "stojace-tyce-s-balonmi"),
    },
  });
  standsCategory.blocks = [{
    type: "rental",
    category: {
      ...standsBlock.category,
      offers: standsBlock.category.offers.filter((offer) => offer.id !== "stojace-tyce-s-balonmi"),
    },
  }];
}

const spaceCategory = fromServices(
  "inventar-vyzdoba-priestoru",
  "Výzdoba priestoru",
  "Strom odtlačkov, náramky, okuliare, cigar bar, lampáše, čapovacie stanice a detský kútik.",
  ["strom-na-platne", "naramky", "okuliare", "cigar-bar"],
  ["doplnky-pre-hosti", "prenajom-detsky-kutik"],
);

const otherCategory = fromRental("prenajom-ostatne");
const otherBlock = otherCategory.blocks[0];
const spaceRentalIds = new Set(["lampase", "capovacie-stanice", "detsky-kutik"]);
if (otherBlock.type === "rental") {
  welcomeCategory.blocks.push({
    type: "rental",
    category: {
      ...otherBlock.category,
      title: welcomeCategory.title,
      text: "",
      offers: otherBlock.category.offers.filter((offer) => offer.id === "champagne-tower"),
    },
  });
  spaceCategory.blocks.push({
    type: "rental",
    category: {
      ...otherBlock.category,
      title: spaceCategory.title,
      text: "",
      offers: otherBlock.category.offers.filter((offer) => spaceRentalIds.has(offer.id)),
    },
  });
  const remainingOtherRentals = {
    ...otherBlock.category,
    offers: otherBlock.category.offers.filter((offer) => !spaceRentalIds.has(offer.id) && offer.id !== "champagne-tower"),
  };
  otherCategory.blocks = [{
    type: "rental",
    category: remainingOtherRentals,
  }];
  otherCategory.coverSrc = rentalCategoryCover(remainingOtherRentals).src;
}

const INVENTORY_CATEGORIES: InventoryCategory[] = [
  welcomeCategory,
  standsCategory,
  fromRental("prenajom-vazy-svietniky"),
  fromRental("prenajom-kvetinova-vyzdoba"),
  fromServices(
    "inventar-tlacoviny",
    "Tlačoviny",
    "Pozvánky, menovky, menu, menu s menovkou / karta, balík tlačovín, kniha hostí, box na obálky a dekoratívne obálky.",
    ["pozvanky", "menovky", "menu", "menu-s-menovkou", "balik-tlacovin", "kniha-hosti", "box-na-obalky", "dekorativne-obalky"],
  ),
  fromServices(
    "inventar-vyzdoba-stola",
    "Výzdoba stola",
    "Čísla stolov, servítky, prstenec Diamond, klubové strieborné taniere a svetielka.",
    ["cisla-stolov", "servitky", "prstenec-diamond", "klubove-taniere", "svetielka"],
    undefined,
    "prstenec-diamond",
  ),
  spaceCategory,
  otherCategory,
];

// Accent-insensitive, so both #doplnky-pre-hosti and #doplnky-pre-hostí work.
function normalizeHash(hash: string) {
  let value = hash.replace(/^#/, "");
  try {
    value = decodeURIComponent(value);
  } catch {
    // keep the raw value
  }
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function findCategoryByHash(hash: string) {
  const id = normalizeHash(hash);
  return INVENTORY_CATEGORIES.find((category) => category.id === id || category.aliases?.includes(id));
}

export default function Inventory() {
  const [openCats, setOpenCats] = useState<string[]>([]);

  // Deep links (#prenajom-..., #inventar-..., old #doplnky-...) open the matching category and scroll to it.
  useEffect(() => {
    const openFromHash = () => {
      const category = findCategoryByHash(window.location.hash);
      if (!category) return;
      const { id } = category;
      setOpenCats([id]);
      window.requestAnimationFrame(() => {
        document
          .getElementById(id)
          ?.querySelector(".inv-cat-cover")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("popstate", openFromHash);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("popstate", openFromHash);
    };
  }, []);

  function toggleCategory(id: string) {
    // Accordion: opening a category closes the previously open one.
    const opening = !openCats.includes(id);
    setOpenCats(opening ? [id] : []);
    if (opening) {
      // Scroll to the item list, not the cover: the cover sits above the previous panel on desktop.
      window.requestAnimationFrame(() => {
        document
          .getElementById(`${id}-panel`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  return (
    <section id="galeria">
      <div className="rental-bg-lines" />
      <div className="rental-glow" />
      <div className="rental-stage reveal reveal-d2">
        <h2 className="inv-intro reveal">
          Vyberte si inventár pre kompletnú výzdobu <em>alebo prenájom jednotlivých dekorácií</em>
        </h2>
        <div className="inv-cats">
          {INVENTORY_CATEGORIES.map((category, index) => {
            const pair = Math.floor(index / 2);
            const layout = {
              "--inv-col": (index % 2) + 1,
              "--inv-cover-row": pair * 3 + 1,
              "--inv-panel-row": pair * 3 + 2 + (index % 2),
            } as CSSProperties;
            return (
              <CategoryBanner
                key={category.id}
                id={category.id}
                title={category.title}
                lead={category.lead}
                coverSrc={category.coverSrc}
                isOpen={openCats.includes(category.id)}
                onToggle={() => toggleCategory(category.id)}
                layout={layout}
              >
                {category.blocks.map((block, blockIndex) => (
                  <div className="inv-cat-block" key={blockIndex}>
                    {block.type === "rental" ? (
                      <RentalItems category={block.category} />
                    ) : (
                      <ServiceItems items={block.items} eyebrow={category.title} afterSelect="stay" />
                    )}
                  </div>
                ))}
              </CategoryBanner>
            );
          })}
        </div>
      </div>
    </section>
  );
}
