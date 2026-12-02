// Real, live product photos pulled from the existing /hire catalog, reused across
// the new service/location pages' "what's included" sections so every image is a
// genuine product photo (only hero banners use placeholder art pending real photography).
export const HIRE_ITEMS = {
  WALKWAY_ARCH: { slug: "walkway-arch-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Walkway_Arch_with_Lights_6fef29f9fe.png" },
  WHITE_ACRYLIC_ARCH_BACKDROP: { slug: "white-acrylic-arch-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/WHITE_ACRYLIC_ARCH_BACKDROP_a2af93def8.png" },
  ARTIFICIAL_ROSE_FLOWER_WALL: { slug: "artificial-rose-flower-wall-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/ARTIFICIAL_FLOWER_BARRIER_cc50b5f471.png" },
  GOLD_PLINTHS_SET: { slug: "gold-plinths-set-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/GOLDEN_PLINTHS_dc3cb72957.png" },
  MR_AND_MRS_NEON_SIGN: { slug: "mr-and-mrs-neon-sign-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Mr_and_Mrs_NEON_SIGN_999e6d1a66.png" },
  RED_CARPET: { slug: "red-carpet-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/RED_CARPET_34c83b1b60.png" },
  GOLD_HEART_ARCH: { slug: "gold-heart-arch-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Gold_Heart_Backdrop_bf76828112.png" },
  CHAIR_SASH: { slug: "chair-sash-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/CHAIR_SASHES_and_BANDS_dc69be89ae.png" },
  WEDDING_LOVESEAT_CHAIR: { slug: "wedding-loveseat-chair-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Wedding_Chair_3b698d8c17.png" },
  GOLD_CANDELABRA: { slug: "gold-candelabra-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Golden_Candle_Holder_2187d2fb89.png" },
  HAPPY_BIRTHDAY_BACKDROP: { slug: "happy-birthday-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/HAPPY_BIRTHDAY_BACKDROPS_fbd04949ef.png" },
  UNICORN_BACKDROP: { slug: "unicorn-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/UNICORN_BACKDROPS_14c9ac9f3c.png" },
  BLUEY_BACKDROP: { slug: "bluey-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/BLUEY_BACKDROPS_c41c22ce14.png" },
  BIRTHDAY_18TH_NEON_SIGN: { slug: "18th-birthday-neon-sign-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/18_NUMBER_NEON_SIGN_9bd6c18fe1.png" },
  SWEET_16_NEON_SIGN: { slug: "sweet-16-neon-sign-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/SWEET_16_NEON_SIGN_ed86dc0a6c.png" },
  FAIRY_LIGHTS: { slug: "fairy-lights-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/FAIRY_LIGHTS_25cd4e6c14.png" },
  BAPTISM_BACKDROP: { slug: "baptism-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/BAPTISM_BACKDROP_af4166d2da.png" },
  GOD_BLESS_EUCALYPTUS_BACKDROP: { slug: "god-bless-eucalyptus-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/GOD_BLESS_BACKDROPS_e8ef5c3701.png" },
  GOD_BLESS_BLUE_FLORAL_BACKDROP: { slug: "god-bless-blue-floral-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/GOD_BLESS_BACKDROPS_2_3fc4145c9a.png" },
  WHITE_PLINTH: { slug: "white-plinth-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/WHITE_PLINTHS_63992a65d4.png" },
  FLOWER_WREATH: { slug: "flower-wreath-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/FLOWER_WREATH_1256be469b.png" },
  WHITE_ROUND_TABLECLOTH: { slug: "white-round-tablecloth-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/WHITE_ROUND_TABLE_CLOTH_61bec28aee.png" },
  WHITE_ROUND_BACKDROP: { slug: "white-round-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/WHITE_ROUND_BACKDROP_e025bbc2ab.png" },
  MARQUEE_NUMBER_LIGHTS: { slug: "marquee-number-lights-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/MARQUEE_NUMBER_LIGHTS_c7a9128160.png" },
  GOLD_WELCOME_SIGN_STAND: { slug: "gold-welcome-sign-stand-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/GOLDEN_WELCOME_SIGN_fc8d5f1b03.png" },
  ROSE_GOLD_CANDLE_HOLDER: { slug: "rose-gold-candle-holder-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Rose_Gold_Candle_Holder_5dd8bb7c54.png" },
  ACRYLIC_GOLD_BACKDROP: { slug: "acrylic-gold-backdrop-hire-brisbane", image: "https://strapi.momentzevents.com.au/uploads/Acrylic_Golden_Backdrop_0cf12b4505.png" },
} as const;

export function hireHref(slug: string) {
  return `/hire/${slug}`;
}
