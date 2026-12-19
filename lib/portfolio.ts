// Portfolio photos. Files live in /public/portfolio (each has a logo badge and is resized to 480, 800 and 1200 wide).
// To hide a photo, delete its block. New photos: add a block with the same fields.
export type PortfolioCategory = "Kitchens" | "Built-in cupboards" | "Doors" | "Ceilings & drywall" | "Shopfitting"

export interface PortfolioItem {
  slug: string
  category: PortfolioCategory
  title: string
  alt: string
  blurb: string
  width: number
  height: number
  color: string
  sizes: Record<number, string>
}

export const PORTFOLIO_FILTERS = ["All", "Kitchens", "Built-in cupboards", "Doors", "Ceilings & drywall", "Shopfitting"] as const

// The photos that turn in the home page hero, in this order
export const HERO_SLUGS = ["white-shaker-kitchen-navy-metro-tiles-johannesburg", "dark-wood-u-shaped-kitchen-green-splashback-johannesburg", "white-dressing-table-lit-mirror-johannesburg", "four-panel-sliding-timber-door", "walnut-kitchen-gas-range-glass-display-units", "oak-finish-kitchen-patterned-splashback-johannesburg"] as const

export const portfolio: PortfolioItem[] = [
  {
    slug: "white-shaker-kitchen-navy-metro-tiles-johannesburg",
    category: "Kitchens",
    title: "White shaker kitchen with navy metro tiles",
    alt: "White shaker kitchen with navy metro tile splashback, gas hob and cup handles, Johannesburg",
    blurb: "White shaker doors, cup handles and navy metro tiles around a gas hob.",
    width: 1200,
    height: 1600,
    color: "#88827a",
    sizes: { 480: "white-shaker-kitchen-navy-metro-tiles-johannesburg-480.webp", 800: "white-shaker-kitchen-navy-metro-tiles-johannesburg-800.webp", 1200: "white-shaker-kitchen-navy-metro-tiles-johannesburg-1200.webp" },
  },
  {
    slug: "dark-wood-u-shaped-kitchen-green-splashback-johannesburg",
    category: "Kitchens",
    title: "Dark wood U-shaped kitchen with green splashback",
    alt: "Dark wood U-shaped kitchen with green glass splashback and a mirrored pass-through, Johannesburg",
    blurb: "A U-shaped dark wood kitchen with a green glass splashback and a mirrored pass-through.",
    width: 1200,
    height: 900,
    color: "#89745b",
    sizes: { 480: "dark-wood-u-shaped-kitchen-green-splashback-johannesburg-480.webp", 800: "dark-wood-u-shaped-kitchen-green-splashback-johannesburg-800.webp", 1200: "dark-wood-u-shaped-kitchen-green-splashback-johannesburg-1200.webp" },
  },
  {
    slug: "white-dressing-table-lit-mirror-johannesburg",
    category: "Built-in cupboards",
    title: "White dressing table with lit mirror and shelves",
    alt: "White built-in dressing table with a mirror framed by round bulbs, open shelves on both sides and drawers, Johannesburg",
    blurb: "A built-in dressing table with a lit mirror, side shelves and drawers.",
    width: 800,
    height: 1422,
    color: "#a8a69f",
    sizes: { 480: "white-dressing-table-lit-mirror-johannesburg-480.webp", 800: "white-dressing-table-lit-mirror-johannesburg-800.webp" },
  },
  {
    slug: "four-panel-sliding-timber-door",
    category: "Doors",
    title: "Four-panel sliding timber door",
    alt: "Four-panel sliding timber and glass door fitted in a lounge opening",
    blurb: "A four-panel sliding timber and glass door.",
    width: 1200,
    height: 900,
    color: "#625653",
    sizes: { 480: "four-panel-sliding-timber-door-480.webp", 800: "four-panel-sliding-timber-door-800.webp", 1200: "four-panel-sliding-timber-door-1200.webp" },
  },
  {
    slug: "walnut-kitchen-gas-range-glass-display-units",
    category: "Kitchens",
    title: "Walnut kitchen with gas range and glass display units",
    alt: "Walnut kitchen with a stainless steel gas range cooker, black glass splashback and lit glass display cabinets",
    blurb: "Walnut-finish units, black worktop and lit glass display cabinets around a gas range cooker.",
    width: 800,
    height: 1067,
    color: "#8c705f",
    sizes: { 480: "walnut-kitchen-gas-range-glass-display-units-480.webp", 800: "walnut-kitchen-gas-range-glass-display-units-800.webp" },
  },
  {
    slug: "floor-to-ceiling-white-built-in-cupboards-johannesburg",
    category: "Built-in cupboards",
    title: "Floor-to-ceiling white built-in cupboards",
    alt: "Floor-to-ceiling white built-in cupboards with raised panel doors and glass display units, Johannesburg",
    blurb: "Wall-to-wall white cupboards with glass-fronted display units and drawers.",
    width: 1200,
    height: 534,
    color: "#a09d91",
    sizes: { 480: "floor-to-ceiling-white-built-in-cupboards-johannesburg-480.webp", 800: "floor-to-ceiling-white-built-in-cupboards-johannesburg-800.webp", 1200: "floor-to-ceiling-white-built-in-cupboards-johannesburg-1200.webp" },
  },
  {
    slug: "salon-fit-out-custom-cabinets-stained-glass-johannesburg",
    category: "Shopfitting",
    title: "Salon fit-out with custom cabinets and stained glass",
    alt: "Hair salon fit-out with custom timber cabinets, stained glass doors and a basin station, Johannesburg",
    blurb: "Custom cabinets with stained glass doors and a basin station for a hair salon.",
    width: 800,
    height: 545,
    color: "#6e6758",
    sizes: { 480: "salon-fit-out-custom-cabinets-stained-glass-johannesburg-480.webp", 800: "salon-fit-out-custom-cabinets-stained-glass-johannesburg-800.webp" },
  },
  {
    slug: "oak-finish-kitchen-patterned-splashback-johannesburg",
    category: "Kitchens",
    title: "Oak-finish kitchen with patterned splashback",
    alt: "Oak-finish kitchen units with a patterned tile splashback, dark worktop and gas hob, Johannesburg",
    blurb: "Oak-finish units, a patterned splashback, dark worktop and gas hob.",
    width: 800,
    height: 600,
    color: "#aea399",
    sizes: { 480: "oak-finish-kitchen-patterned-splashback-johannesburg-480.webp", 800: "oak-finish-kitchen-patterned-splashback-johannesburg-800.webp" },
  },
  {
    slug: "white-glazed-timber-double-door",
    category: "Doors",
    title: "White glazed timber double door",
    alt: "White painted glazed timber double door with a black lever handle",
    blurb: "A white painted double door with glass panes and a black lever handle.",
    width: 1200,
    height: 1600,
    color: "#a28d7c",
    sizes: { 480: "white-glazed-timber-double-door-480.webp", 800: "white-glazed-timber-double-door-800.webp", 1200: "white-glazed-timber-double-door-1200.webp" },
  },
  {
    slug: "grey-kitchen-island-gas-hob-johannesburg",
    category: "Kitchens",
    title: "Grey kitchen island with gas hob",
    alt: "Grey kitchen island with a built-in gas hob beside a face-brick wall, Johannesburg",
    blurb: "A large grey island with a built-in gas hob.",
    width: 800,
    height: 600,
    color: "#65645d",
    sizes: { 480: "grey-kitchen-island-gas-hob-johannesburg-480.webp", 800: "grey-kitchen-island-gas-hob-johannesburg-800.webp" },
  },
  {
    slug: "retail-shop-fit-out-ceiling-bulkheads-johannesburg",
    category: "Shopfitting",
    title: "Retail shop fit-out with ceiling bulkheads",
    alt: "Retail shop fit-out in progress with ceiling bulkheads, track lighting and display units, Johannesburg",
    blurb: "A shop fit-out in progress: ceiling bulkheads, lighting and display units.",
    width: 480,
    height: 343,
    color: "#75736f",
    sizes: { 480: "retail-shop-fit-out-ceiling-bulkheads-johannesburg-480.webp" },
  },
  {
    slug: "white-shaker-laundry-cupboards-johannesburg",
    category: "Built-in cupboards",
    title: "White shaker laundry cupboards",
    alt: "White shaker-style laundry room cupboards with a worktop over the washing machine, Johannesburg",
    blurb: "Tall pantry cupboards, wall units and a worktop over the washing machine.",
    width: 1200,
    height: 1600,
    color: "#b3a79f",
    sizes: { 480: "white-shaker-laundry-cupboards-johannesburg-480.webp", 800: "white-shaker-laundry-cupboards-johannesburg-800.webp", 1200: "white-shaker-laundry-cupboards-johannesburg-1200.webp" },
  },
  {
    slug: "white-shaker-kitchen-black-bar-handles-installation-johannesburg",
    category: "Kitchens",
    title: "White shaker kitchen with black bar handles",
    alt: "White shaker kitchen with black bar handles, a light worktop and a freestanding range cooker during installation, Johannesburg",
    blurb: "A white shaker kitchen being installed, with black bar handles and a freestanding range cooker.",
    width: 1200,
    height: 900,
    color: "#8c8275",
    sizes: { 480: "white-shaker-kitchen-black-bar-handles-installation-johannesburg-480.webp", 800: "white-shaker-kitchen-black-bar-handles-installation-johannesburg-800.webp", 1200: "white-shaker-kitchen-black-bar-handles-installation-johannesburg-1200.webp" },
  },
  {
    slug: "built-in-living-room-bookcase-shaker-doors-johannesburg",
    category: "Built-in cupboards",
    title: "Built-in living room bookcase with shaker doors",
    alt: "Built-in living room bookcase with open shelves and shaker cupboard doors below, Johannesburg",
    blurb: "A wall-to-wall bookcase with open shelves above and shaker cupboards below.",
    width: 800,
    height: 600,
    color: "#9e8c71",
    sizes: { 480: "built-in-living-room-bookcase-shaker-doors-johannesburg-480.webp", 800: "built-in-living-room-bookcase-shaker-doors-johannesburg-800.webp" },
  },
  {
    slug: "dark-wood-kitchen-frosted-glass-cabinets-johannesburg",
    category: "Kitchens",
    title: "Dark wood kitchen with frosted glass cabinets",
    alt: "Dark wood kitchen with frosted glass wall cabinets, green glass splashback and cream worktop, Johannesburg",
    blurb: "Dark wood units with frosted glass wall cabinets and a green glass splashback.",
    width: 1200,
    height: 900,
    color: "#998162",
    sizes: { 480: "dark-wood-kitchen-frosted-glass-cabinets-johannesburg-480.webp", 800: "dark-wood-kitchen-frosted-glass-cabinets-johannesburg-800.webp", 1200: "dark-wood-kitchen-frosted-glass-cabinets-johannesburg-1200.webp" },
  },
  {
    slug: "light-grey-kitchen-black-bar-handles-johannesburg",
    category: "Kitchens",
    title: "Light grey kitchen with black bar handles",
    alt: "Light grey fitted kitchen units with black bar handles, tall unit and island, Johannesburg",
    blurb: "Light grey units with black bar handles, a tall unit and an island.",
    width: 800,
    height: 1067,
    color: "#8a8881",
    sizes: { 480: "light-grey-kitchen-black-bar-handles-johannesburg-480.webp", 800: "light-grey-kitchen-black-bar-handles-johannesburg-800.webp" },
  },
  {
    slug: "white-framed-door-kitchen-black-worktop-johannesburg",
    category: "Kitchens",
    title: "White framed-door kitchen with black worktop",
    alt: "White framed-door kitchen cupboards with a black worktop and island, Johannesburg",
    blurb: "White framed doors with a black worktop and island.",
    width: 1200,
    height: 1600,
    color: "#9d9a90",
    sizes: { 480: "white-framed-door-kitchen-black-worktop-johannesburg-480.webp", 800: "white-framed-door-kitchen-black-worktop-johannesburg-800.webp", 1200: "white-framed-door-kitchen-black-worktop-johannesburg-1200.webp" },
  },
  {
    slug: "dark-wood-kitchen-built-in-oven-hob-johannesburg",
    category: "Kitchens",
    title: "Dark wood kitchen with built-in oven and hob",
    alt: "Dark wood kitchen drawers with a built-in oven, gas hob and cream worktop, Johannesburg",
    blurb: "A built-in oven and hob run with deep drawers and a cream worktop.",
    width: 1200,
    height: 900,
    color: "#967d5e",
    sizes: { 480: "dark-wood-kitchen-built-in-oven-hob-johannesburg-480.webp", 800: "dark-wood-kitchen-built-in-oven-hob-johannesburg-800.webp", 1200: "dark-wood-kitchen-built-in-oven-hob-johannesburg-1200.webp" },
  },
  {
    slug: "blue-grey-shaker-kitchen-metro-tiles-patterned-floor-johannesburg",
    category: "Kitchens",
    title: "Blue-grey shaker kitchen with metro tiles",
    alt: "Blue-grey shaker kitchen with white metro tiles, a marble-look worktop and patterned floor tiles, Johannesburg",
    blurb: "Blue-grey shaker doors, white metro tiles and a patterned tile floor.",
    width: 1200,
    height: 1600,
    color: "#787778",
    sizes: { 480: "blue-grey-shaker-kitchen-metro-tiles-patterned-floor-johannesburg-480.webp", 800: "blue-grey-shaker-kitchen-metro-tiles-patterned-floor-johannesburg-800.webp", 1200: "blue-grey-shaker-kitchen-metro-tiles-patterned-floor-johannesburg-1200.webp" },
  },
  {
    slug: "suspended-office-ceiling-light-panels-johannesburg",
    category: "Ceilings & drywall",
    title: "Suspended office ceiling with light panels",
    alt: "Suspended grid ceiling with white tiles and recessed light panels in an office, Johannesburg",
    blurb: "A suspended grid ceiling with recessed light panels.",
    width: 800,
    height: 450,
    color: "#c3c4c5",
    sizes: { 480: "suspended-office-ceiling-light-panels-johannesburg-480.webp", 800: "suspended-office-ceiling-light-panels-johannesburg-800.webp" },
  },
  {
    slug: "kitchen-ceiling-new-plasterboard-johannesburg",
    category: "Ceilings & drywall",
    title: "Kitchen ceiling boarded with new plasterboard",
    alt: "Kitchen ceiling boarded with new plasterboard sheets before finishing, Johannesburg",
    blurb: "New plasterboard fixed to a kitchen ceiling, ready for finishing.",
    width: 800,
    height: 600,
    color: "#8f8d85",
    sizes: { 480: "kitchen-ceiling-new-plasterboard-johannesburg-480.webp", 800: "kitchen-ceiling-new-plasterboard-johannesburg-800.webp" },
  },
]

const widths = (item: PortfolioItem) => Object.keys(item.sizes).map(Number).sort((a, b) => a - b)

export const imgSrc = (item: PortfolioItem, width: number) => {
  const w = widths(item).find((x) => x >= width) ?? widths(item).at(-1)!
  return `/portfolio/${item.sizes[w]}`
}

export const largestSrc = (item: PortfolioItem) => `/portfolio/${item.sizes[widths(item).at(-1)!]}`

export const imgSrcSet = (item: PortfolioItem) =>
  widths(item)
    .map((w) => `/portfolio/${item.sizes[w]} ${w}w`)
    .join(", ")

export const heroItems = () => HERO_SLUGS.map((s) => portfolio.find((p) => p.slug === s)!).filter(Boolean)
