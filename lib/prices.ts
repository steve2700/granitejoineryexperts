// All prices in one place. Change a number here and every page updates.
export const PRICES_UPDATED = "18 December 2026"
export const PRICES_UPDATED_ISO = "2026-12-18"

export const DOOR_PRICES = {
  interior: 650, // per standard interior door
  exterior: 850, // per standard exterior door
  callout: 300, // charged when we come for ONE door only
}

export const CUTOUT_PRICES = { from: 1800, to: 3200 } // oven or hob cutout resize, depends on number of cutouts

export const rand = (n: number) => "R" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")

export const doorExamples = [
  { label: "1 interior door", total: DOOR_PRICES.interior + DOOR_PRICES.callout, note: `${rand(DOOR_PRICES.interior)} + ${rand(DOOR_PRICES.callout)} call-out` },
  { label: "2 interior doors", total: DOOR_PRICES.interior * 2, note: "No call-out fee" },
  { label: "3 interior doors", total: DOOR_PRICES.interior * 3, note: "No call-out fee" },
  { label: "1 exterior door", total: DOOR_PRICES.exterior + DOOR_PRICES.callout, note: `${rand(DOOR_PRICES.exterior)} + ${rand(DOOR_PRICES.callout)} call-out` },
  { label: "2 exterior doors", total: DOOR_PRICES.exterior * 2, note: "No call-out fee" },
  { label: "1 interior + 1 exterior", total: DOOR_PRICES.interior + DOOR_PRICES.exterior, note: "No call-out fee" },
]
