// Extra, product-specific copy for the products we feature most on the service pages.
// `styling` is added under the Strapi description (together they are 150+ words);
// `faq` is an extra product-specific question. Only facts from the product's own data are stated;
// pairing ideas are suggestions.
export interface ProductExtra {
  styling: string;
  faq: { question: string; answer: string };
}

export const PRODUCT_EXTRA: Record<string, ProductExtra> = {
  "white-round-backdrop-hire-brisbane": {
    styling:
      "Because the surface is plain gloss white, this backdrop takes on whatever you put in front of it. Try a neon sign for a birthday photo corner, a floral arrangement for an engagement party, or balloon garlands for a kids' party. It splits down the centre for transport, so it fits easily into most vehicles and venues. Teams often pair it with white plinths for the cake and a set of fairy lights behind the panel for a soft glow after dark.",
    faq: {
      question: "What can I put in front of the white round backdrop?",
      answer: "Anything that suits your theme: neon signs, florals, balloons, plinths or a cake table. The plain white surface works with most colour schemes.",
    },
  },
  "acrylic-gold-backdrop-hire-brisbane": {
    styling:
      "This backdrop works as the main feature of a room, so keep the rest of the styling simple. The set includes three matching pedestal tables with mirrored glass tops, which can hold a cake, florals or candles in front of the lattice. It suits head tables, ceremony stages and anniversary dinners. If you want more height and sparkle, add gold candelabras on the tables and a few fairy lights behind the panel. Because it is priced as a premium piece, it is worth planning the room around it. Tell us your venue, ceiling height and floor surface when you enquire so we can confirm the setup.",
    faq: {
      question: "What is included with the acrylic gold backdrop?",
      answer: "The listing describes the lotus-style gold lattice backdrop with three matching pedestal tables with gold rods and mirrored glass tops. Check the product photos, or ask us when you enquire, to confirm the full set for your date.",
    },
  },
  "baptism-backdrop-hire-brisbane": {
    styling:
      "The sage green and white palette is calm and reverent, so it suits a quiet family celebration at home or a hall. Place the circular backdrop behind the main table and arrange the three pedestal covers in front for the cake and gifts. The listing notes that custom script lettering can be added, so ask us about personalising it for the occasion. White plinths and a flower wreath work well alongside it.",
    faq: {
      question: "Can the baptism backdrop be personalised?",
      answer: "The product description notes that it can be personalised with custom script lettering for the occasion. Contact us with your wording and date to confirm what is possible.",
    },
  },
  "bluey-backdrop-hire-brisbane": {
    styling:
      "This set is built around the cake and gift table. Place the circular backdrop behind the table, then arrange the three themed pedestal covers in front to hold the cake, cupcakes or party bags. Because it is a character backdrop, keep the surrounding decor light, such as balloons in a few colours and a happy birthday sign. If your party is outdoors, a gazebo gives the display some shade.",
    faq: {
      question: "Does the Bluey backdrop come with pedestals?",
      answer: "The description lists the circular backdrop plus three cylindrical pedestal covers with further scenes of the characters. Confirm the set when you enquire.",
    },
  },
  "god-bless-eucalyptus-backdrop-hire-brisbane": {
    styling:
      "The eucalyptus wreath and gold-dusted greenery give this backdrop a natural look that suits a home, garden or hall. Centre it behind the main table with the three pedestal covers in front for the cake and keepsakes. White plinths, a flower wreath and white round tablecloths keep the rest of the table clean so the backdrop stays the focus. It suits a Holy Communion, baptism or christening.",
    faq: {
      question: "Is the God Bless eucalyptus backdrop suitable for a Holy Communion?",
      answer: "Yes. It is described as suitable for a baptism or holy communion. See our Holy Communion decorations page for pieces that go with it.",
    },
  },
  "god-bless-blue-floral-backdrop-hire-brisbane": {
    styling:
      "Blue and white florals around a gold cross give this backdrop a softer, cooler look than the eucalyptus design. It suits a Holy Communion, baptism or dedication, and works well with white linen and white plinths, which let the blue stand out. Position the circular backdrop behind the main table and place the three floral pedestal covers in front for the cake and gifts. Add a few fairy lights if your celebration runs into the evening.",
    faq: {
      question: "Which occasions suit the God Bless blue floral backdrop?",
      answer: "The listing describes it as suitable for a baptism, communion or dedication. It is a good fit for any religious celebration where you want a blue and white palette.",
    },
  },
  "gold-heart-arch-hire-brisbane": {
    styling:
      "The mirror-gold finish picks up the light around it, so position the arch where it will catch lamps or fairy lights. Many couples use it behind the couple's table or at the entrance for photos. It also suits anniversaries and Valentine's Day dinners. Keep the base clear, or dress it with a few florals and candles, and use a gold plinth set nearby if you want a cohesive look. Send us your venue and the spot you have in mind when you enquire, so we can confirm there is room for the base and plan delivery and setup.",
    faq: {
      question: "Can the gold heart arch be used indoors and outdoors?",
      answer: "It can be used where there is room for it and a stable surface. Tell us about your venue when you enquire so that we can confirm it suits the space.",
    },
  },
  "happy-birthday-backdrop-hire-brisbane": {
    styling:
      "The black and gold palette suits adults and older children, and it looks best with simple, metallic decor in front of it: gold balloons, a black tablecloth and a few candles or fairy lights. Use the three cylindrical pedestal covers to hold the cake, desserts or gifts. If you want a number as well, add marquee number lights next to the backdrop to mark the age.",
    faq: {
      question: "What ages is the Happy Birthday backdrop suitable for?",
      answer: "The black and gold design suits most ages, from teenagers through to milestone adult birthdays. Pair it with marquee number lights to mark the age.",
    },
  },
  "unicorn-backdrop-hire-brisbane": {
    styling:
      "The pastel rainbow and floral garlands suit first birthdays, princess parties and fairy themes. Set the circular backdrop behind the dessert table, and keep the rest of the palette soft, with pastel balloons, white or pink plinths and a few fairy lights. It makes a good photo spot for the birthday child, so leave space in front for photos. Send us your theme colours and party date, and we will confirm availability and help you choose matching plinths, balloons or table linen. Delivery, setup and pack down are available across Brisbane and surrounding regions, and your quote confirms the details.",
    faq: {
      question: "Is the unicorn backdrop good for a first birthday?",
      answer: "The product description lists it as suitable for first birthdays as well as princess and fairy-themed parties.",
    },
  },
  "walkway-arch-hire-brisbane": {
    styling:
      "This installation is designed as a statement aisle or entrance. Because it is modular, the length of the walkway depends on the space and what you hire, so tell us the dimensions of your venue and where guests will walk. The translucent panels take light well, so it also suits evening events. Combine it with a red carpet or a flower runner along the ground for a finished look. Because it is a larger installation, enquire early, and tell us whether the surface is lawn, concrete or indoor flooring so we can plan a stable setup.",
    faq: {
      question: "How long is the walkway arch?",
      answer: "The arch is modular, so the length depends on the venue. Send us your space measurements and we will advise on what fits.",
    },
  },
  "white-acrylic-arch-backdrop-hire-brisbane": {
    styling:
      "The four staggered arch panels give you a ready-made architectural frame without any extra decor. Use it behind a ceremony table, a couple's sofa or a cake table. Gold trim picks up gold plinths and candelabras, while the white centres let florals or neon signs stand out. It is an easy way to make a plain hall look styled. Send us the width of your wall or stage and we will confirm the panels fit, and talk through delivery and setup for your date and venue.",
    faq: {
      question: "What does the white acrylic arch backdrop look like?",
      answer: "It is a set of four arch-shaped panels with white centres and polished gold metallic trim, arranged small, large, large, small. See the photos on this page.",
    },
  },
  "artificial-rose-flower-wall-hire-brisbane": {
    styling:
      "Because the roses are artificial, the wall looks the same all day and needs no watering. Use panels as a ceremony or stage backdrop, behind a photo booth, or along a reception table as skirting. The deep red and burgundy tones suit romantic and classic themes, and gold plinths or candelabras in front of the wall will stand out against the dark colour. This item has a minimum two day rental, so factor that into your plan. We deliver, set up and pack down across Brisbane, and your quote confirms details for your venue and date.",
    faq: {
      question: "How many panels do I need?",
      answer: "It depends on the width of the area you want to cover. Tell us the size of your backdrop or table and we will suggest how many panels to hire.",
    },
  },
  "flower-wreath-hire-brisbane": {
    styling:
      "At a low price per day, the wreath is an easy way to add florals without a big budget. Hang it on a wall or backdrop frame, lay it flat as a table centrepiece, or stand it on an easel for a tribute display. The white and cream tones go with most colour schemes and look natural next to white plinths and tablecloths. This item has a minimum two day rental. Ask us about hiring several wreaths together if you want a matching set for tables or a wall display.",
    faq: {
      question: "Can the flower wreath be used as a table centrepiece?",
      answer: "Yes. The description lists it as suitable as a centrepiece, wall hanging or standing tribute piece.",
    },
  },
  "wedding-loveseat-chair-hire-brisbane": {
    styling:
      "Place the loveseat at the front of your ceremony, at the head of your reception or in front of a backdrop for portraits. Its gold frame and white upholstery sit well in front of florals or neutral walls. Because it is a single piece, it works for small celebrations as well as large weddings. It pairs well with an arch or flower wall behind it and a red carpet or flower runner in front. Send us your venue and date for a quote including delivery and setup.",
    faq: {
      question: "Can guests sit on the wedding loveseat?",
      answer: "It is designed as couples' seating or a photo prop. Ask us if you have a specific use in mind and we will confirm.",
    },
  },
  "chair-sash-hire-brisbane": {
    styling:
      "The price is per sash, so most clients hire one for every guest chair. The sash slides over the chair back and gathers into a bow with a rhinestone buckle, so setup is quick. Because it is stretch Lycra, it suits different chair styles. It works well with white chairs and matching tablecloths. This item has a minimum two day rental. Tell us how many chairs you need and the date, and we will confirm availability and a total in your quote. Hire them for the whole venue for a coordinated look.",
    faq: {
      question: "Do chair sashes fit any chair?",
      answer: "The description says the stretch, wrinkle-free Lycra slides easily over any chair back. If you have an unusual chair, tell us and we will confirm.",
    },
  },
  "fairy-lights-hire-brisbane": {
    styling:
      "Fairy lights are the easiest way to add warmth to a space. Wrap them around a gazebo frame, drape them behind a backdrop, or place them in jars on tables. The wire is moldable, so you can shape it around objects. They look best in the evening, so plan your layout for the time the party will be dark. Tell us how large an area you want to cover, and whether it is indoors or outdoors, so we can recommend how many sets to hire and how to power them.",
    faq: {
      question: "Are the fairy lights warm white?",
      answer: "Yes. The listing describes a warm white LED glow on moldable silver or copper wire.",
    },
  },
  "gold-plinths-set-hire-brisbane": {
    styling:
      "Set the four plinths at different positions rather than in a straight line, so the heights read as a group. Use the tallest for florals or signage and the shorter ones for the cake, desserts or candles. The mirrored gold surface reflects the room, so it looks best with simple items on top. They pair well with the acrylic gold backdrop. Send us a photo of your table or backdrop area and we will suggest how to arrange the set. Delivery, setup and pack down are available, and your quote confirms the details.",
    faq: {
      question: "How many plinths are in the gold set?",
      answer: "The product description lists a set of four cylindrical pedestals, arranged from tallest to shortest.",
    },
  },
  "gold-welcome-sign-stand-hire-brisbane": {
    styling:
      "Position the stand at the entrance where guests arrive. It holds your own welcome sign, so bring the printed sign you want to display, or ask about our customised welcome sign printing. You can dress the base with florals or candles. At a wedding, it also works beside the ceremony entrance or reception door. Send us your entrance dimensions and the size of the sign you plan to display so that we can confirm it fits, and ask about delivery and setup. It is a simple, quick-to-install piece, and you can have it ready before guests arrive.",
    faq: {
      question: "Does the welcome sign stand include a sign?",
      answer: "The stand holds your custom welcome sign. We also list a customised welcome sign printing option on our website; contact us to confirm what is included for your date.",
    },
  },
  "gold-candelabra-hire-brisbane": {
    styling:
      "The candelabra is built to be seen from a distance, so place it where guests will notice it, such as the head table, the cake table or the ceremony aisle. Check that your venue allows candles before you book. If it does not, fairy lights are a good alternative. It pairs well with white tablecloths and gold plinths. Hire one for a small table or several for a long banquet table, and ask us about quantities and delivery for your date. Mix it with other table pieces to build a layered centrepiece.",
    faq: {
      question: "Are candles included with the gold candelabra?",
      answer: "The listing describes the candle holders with clear glass tubes. Ask us when you enquire whether candles are included for your hire.",
    },
  },
  "marquee-number-lights-hire-brisbane": {
    styling:
      "You get the full 0 to 9 set, so you can spell out any age, year or date. Stand the numbers on a table, a shelf or the floor beside a backdrop. The warm yellow-gold glow suits birthdays, anniversaries and graduations. Because they are LED, they run cool and are easy to place close to other decor. Tell us the age, year or date you want to display and we will confirm the set suits it. Delivery and setup are available across Brisbane and surrounding regions.",
    faq: {
      question: "Can I spell out a two-digit number?",
      answer: "Yes. The set includes the full range of numbers from 0 to 9, so you can arrange any age or year.",
    },
  },
  "mr-and-mrs-neon-sign-hire-brisbane": {
    styling:
      "Place the sign behind the head table, beside the dessert table or in front of a plain backdrop, where guests will be photographed. The warm yellow-gold glow looks strongest when the room is dimmed, so plan lighting around it. Since it is mounted on a clear backboard, it looks tidy from the front. It works for weddings, bridal showers and engagement parties. At a low price per day, it is one of the easiest ways to add a feature to a reception. Ask us about adding it to a backdrop hire for a complete photo corner.",
    faq: {
      question: "Can the Mr & Mrs neon sign be used outdoors?",
      answer: "Neon signs are best used indoors or in a covered area, and they need a power source. Tell us your venue when you enquire.",
    },
  },
  "red-carpet-hire-brisbane": {
    styling:
      "Roll the carpet out along an aisle or entrance. The rubber backing grips the floor, so it stays flat. It suits wedding aisles, graduation entrances, awards nights and VIP-themed parties. Pair it with a walkway arch or welcome sign for a full entrance, and tell us the length you need so we can confirm what we can supply. Hire it alone for a quick upgrade, or add stanchions or an arch from other listings. Send us your aisle length and date for a quote, including delivery and setup.",
    faq: {
      question: "Does the red carpet slip?",
      answer: "The description says the carpet has a thick rubber backing that grips the floor and prevents slipping.",
    },
  },
  "rose-gold-candle-holder-hire-brisbane": {
    styling:
      "The set has three heights, which you can group in the centre of a table or spread along a long table. The warm champagne tint softens the light from candles. They suit engagement dinners, weddings and intimate parties. Check your venue's candle rules, and pair them with white linen so the tint stands out. Hire several sets for a long table, and ask us about mixing them with the gold candelabra for height. Delivery and setup are available across Brisbane. They also photograph well on a dessert table.",
    faq: {
      question: "How many candle holders are in the rose gold set?",
      answer: "The listing describes a set of three rose gold candle holders in three different heights.",
    },
  },
  "sweet-16-neon-sign-hire-brisbane": {
    styling:
      "The purple glow is a clear focal point for a Sweet 16, so keep the surrounding decor simple. Mount or stand the sign in front of a plain backdrop, and set a dessert table nearby. Because it is LED, it is energy-efficient and runs cool. Place it at the spot where guests will be photographed, and dim the room slightly for the best effect. Ask us about pairing it with a backdrop and a dessert table, and send your date and venue for a quote, including delivery and setup in Brisbane and surrounding regions.",
    faq: {
      question: "What colour is the Sweet 16 neon sign?",
      answer: "It glows in a vibrant purple LED, with a script 'sweet' and block numerals '16' on a clear backboard.",
    },
  },
  "white-plinth-hire-brisbane": {
    styling:
      "This set of three heights is the easiest way to build a display. Use two or three together and vary the arrangement: one tall plinth with a floral arrangement, a medium one for the cake and a short one for cupcakes or signage. The gloss white goes with most themes and looks crisp in photos. It suits weddings, baby showers, birthdays and religious celebrations. Tell us what you plan to display and how many guests you expect, and we will suggest how to arrange the set. Delivery, setup and pack down are available across Brisbane.",
    faq: {
      question: "How many white plinths are in the set?",
      answer: "The product description lists a set of three cylindrical plinths in different heights.",
    },
  },
  "white-round-tablecloth-hire-brisbane": {
    styling:
      "Full-drop coverage means the cloth falls to the floor, which hides table legs and gives a tidy, formal finish. Hire one per round table and add centrepieces such as candle holders or a flower wreath. White tablecloths also make a good base for colourful sashes, backdrops or cake tables nearby. Tell us your table sizes when you enquire. This item has a minimum two day rental, and it is priced per cloth, so hire one for each round table you plan to dress. Ask us about quantities for your guest numbers.",
    faq: {
      question: "What size is the white round tablecloth?",
      answer: "It is a full-drop round tablecloth for round tables. Tell us your table size when you enquire and we will confirm it fits.",
    },
  },
  "18th-birthday-neon-sign-hire-brisbane": {
    styling:
      "The warm gold glow reads clearly in photos, so place the 18 sign where the birthday person will stand. It works well in front of a black or white round backdrop, with a dessert table to the side. Because it is LED and flexible, it is safe to place near other decor, and it can be paired with marquee number lights or a Happy Birthday backdrop. Send us your date, venue and any other pieces you want to pair with the sign, and we will confirm availability and give you a quote with delivery and setup.",
    faq: {
      question: "Is the 18th birthday neon sign safe to use?",
      answer: "The description lists it as a safe, flexible LED sign. It needs a power source, so tell us about your venue when you enquire.",
    },
  },
};
