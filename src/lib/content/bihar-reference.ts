export interface CropReference {
  id: string;
  name: { en: string; hi: string };
  mspPerQuintal?: number;
}

export const BIHAR_CROPS: readonly CropReference[] = [
  { id: "paddy", name: { en: "Paddy (Common)", hi: "धान (सामान्य)" }, mspPerQuintal: 2300 },
  { id: "wheat", name: { en: "Wheat", hi: "गेहूँ" }, mspPerQuintal: 2425 },
  { id: "maize", name: { en: "Maize", hi: "मक्का" }, mspPerQuintal: 2225 },
  { id: "masoor", name: { en: "Masoor (Lentil)", hi: "मसूर" }, mspPerQuintal: 6700 },
  { id: "gram", name: { en: "Chana (Gram)", hi: "चना" }, mspPerQuintal: 5650 },
  { id: "mustard", name: { en: "Mustard", hi: "सरसों" }, mspPerQuintal: 5950 },
] as const;

export const BIHAR_DISTRICTS: readonly string[] = [
  "Patna",
  "Gaya",
  "Muzaffarpur",
  "Bhagalpur",
  "Purnia",
  "Rohtas",
  "Darbhanga",
  "Begusarai",
] as const;

export function getCropById(cropId: string): CropReference | undefined {
  return BIHAR_CROPS.find((c) => c.id === cropId);
}
