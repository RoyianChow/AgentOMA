import type { AilmentId } from "@/config/triage";

/**
 * The `ailment_group.code` each category is stored under. The intake sends
 * these to the server, so they must match the seeded reference codes exactly.
 * Codes only (no PINs, fees or claim limits), so this is safe in the browser.
 */
export const AILMENT_GROUP_CODES: Record<AilmentId, string> = {
  rhinitis: "RHINITIS",
  candidal_stomatitis: "CANDIDAL_STOMATITIS",
  conjunctivitis: "CONJUNCTIVITIS",
  dermatitis: "DERMATITIS",
  dysmenorrhea: "DYSMENORRHEA",
  gerd: "GERD",
  hemorrhoids: "HEMORRHOIDS",
  herpes_labialis: "HERPES_LABIALIS",
  impetigo: "IMPETIGO",
  insect_urticaria: "INSECT_BITES_URTICARIA",
  msk: "MUSCULOSKELETAL_SPRAINS_STRAINS",
  tick_bite: "TICK_BITES",
  uti: "URINARY_TRACT_INFECTION",
  acne: "ACNE",
  canker_sores: "CANKER_SORES",
  nvp: "NAUSEA_VOMITING_PREGNANCY",
  pinworms: "PINWORMS_THREADWORMS",
  vvc: "VULVOVAGINAL_CANDIDIASIS",
  calluses_corns_warts: "CALLUSES_CORNS_WARTS",
  tinea: "TINEA_CORPORIS_CRURIS",
  headache: "HEADACHE",
  pediculosis: "PEDICULOSIS",
  xerophthalmia: "XEROPHTHALMIA",
};
