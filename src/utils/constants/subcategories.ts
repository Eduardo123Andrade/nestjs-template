import { CATEGORIES } from "./categories";

type Subcategory = { category: string, subcategories: Record<string, string> }

export const SUBCATEGORIES: Subcategory[] = [{
  category: CATEGORIES.VEHICLES_AND_TRANSPORTATION,
  subcategories: {
    AUTOMOBILES: "Automóveis",
    MOTORCYCLES: "Motos",
    TRUCKS_AND_UTILITY_VEHICLES: "Caminhões e Utilitários",
    BUSES: "Ônibus",
    AGRICULTURAL_MACHINERY: "Máquinas agrícolas",
    HEAVY_MACHINERY: "Máquinas pesadas (tratores, escavadeiras)",
    BOATS_AND_WATERCRAFT: "Embarcações",
    AIRCRAFT: "Aeronaves",
  }
},
{
  category: CATEGORIES.REAL_ESTATE,
  subcategories: {
    RESIDENTIAL: "Residenciais (casas, apartamentos)",
    COMMERCIAL: "Comerciais (lojas, galpões)",
    URBAN_LAND: "Terrenos urbanos",
    RURAL_AREAS: "Áreas rurais (fazendas, sítios)",
    INDUSTRIAL_PROPERTIES: "Imóveis industriais",
    JUDICIAL_AUCTION_PROPERTIES: "Imóveis em leilão judicial/extrajudicial",
  },
},
{
  category: CATEGORIES.IT_AND_ELETRONIC_GOODS,
  subcategories: {
    COMPUTERS_AND_NOTEBOOKS: "Computadores e notebooks",
    NETWORK_EQUIPMENT: "Equipamentos de rede",
    PRINTERS_AND_PERIPHERALS: "Impressoras e periféricos",
    INDUSTRIAL_IT_EQUIPMENT: "Equipamentos industriais de TI",
    SMARTPHONES_AND_TABLETS: "Smartphones e tablets",
    SECURITY_SYSTEMS: "Sistemas de segurança eletrônica (CFTV)",
  },
},
{
  category: CATEGORIES.INDUSTRIAL_MACHINERY_AND_EQUIPMENT,
  subcategories: {
    MACHINE_TOOLS: "Máquinas operatrizes",
    WELDING_AND_MACHINING: "Equipamentos de solda e usinagem",
    BAKERY_AND_COOLING: "Equipamentos de panificação e refrigeração",
    LAB_EQUIPMENT: "Equipamentos laboratoriais",
    INDUSTRIAL_TOOLS: "Ferramentas industriais",
  },
},
{
  category: CATEGORIES.FURNITURE_AND_COMMERCIAL_EQUIPMENT,
  subcategories: {
    CORPORATE_FURNITURE: "Móveis corporativos (mesas, cadeiras, estantes)",
    INDUSTRIAL_KITCHEN: "Equipamentos de cozinha industrial",
    DISPLAY_CASES: "Expositores, vitrines",
    OFFICE_EQUIPMENT: "Equipamentos de escritório",
    CLIMATE_SYSTEMS: "Sistemas de climatização (ar-condicionado, ventiladores industriais)",
  },
},
{
  category: CATEGORIES.STOCK_AND_MISCELLANEOUS_MATERIALS,
  subcategories: {
    PRODUCT_LOTS: "Lotes de produtos (saldos, devoluções, sobras)",
    RAW_MATERIALS: "Matérias-primas",
    FINISHED_PRODUCTS: "Produtos acabados",
    REUSABLE_EQUIPMENT: "Equipamentos inservíveis para reaproveitamento",
    MISCELLANEOUS_LOTS: "Lotes diversos (paletes, caixas, empilhadeiras)",
  },
},
{
  category: CATEGORIES.ART_ANTIQUES_AND_COLLECTIBLES,
  subcategories: {
    ARTWORK: "Obras de arte",
    HISTORICAL_RELICS: "Relíquias históricas",
    STAMPS_AND_COINS: "Selos, moedas e cédulas",
    MUSICAL_INSTRUMENTS: "Instrumentos musicais",
    COLLECTIBLES: "Itens colecionáveis e raridades",
  },
},
{
  category: CATEGORIES.FASHION_ACCESSORIES_AND_JEWLERY,
  subcategories: {
    CLOTHING_AND_FOOTWEAR: "Roupas e calçados em lote",
    JEWELRY_AND_WATCHES: "Joias e relógios",
    DESIGNER_ACCESSORIES: "Bolsas, óculos, cintos de grife",
    SHOWROOM_PIECES: "Peças de mostruário",
  },
},
{
  category: CATEGORIES.CONSTRUCTION_MATERIALS_AND_EQUIPMENT,
  subcategories: {
    FLOORING_AND_PAINT: "Lotes de pisos, revestimentos, tintas",
    DOORS_AND_WINDOWS: "Portas, janelas, metais sanitários",
    CONSTRUCTION_EQUIPMENT: "Equipamentos para obra (betoneira, andaime)",
    HARDWARE_AND_ELECTRICAL: "Ferragens e itens elétricos",
  },
},
{
  category: CATEGORIES.JUDICIAL_AND_ADMINISTRATIVE_AUCTIONS,
  subcategories: {
    SEIZED_ASSETS: "Bens penhorados",
    BANKRUPT_ASSETS: "Bens de massa falida",
    IMPOUNDED_VEHICLES: "Veículos apreendidos",
    RECOVERY_ASSETS: "Itens de recuperação judicial",
    PUBLIC_AGENCY_ASSETS: "Itens de órgãos públicos (prefeituras, justiça, bancos)",
  },
}
] as const;
