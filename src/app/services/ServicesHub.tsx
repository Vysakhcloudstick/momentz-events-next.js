import Link from "next/link";
import { GradientHeading, CtaButtons, PRIMARY, DARK_TEXT, LIGHT_ACCENT_TEXT, CANVAS_BG, CARD_BG, BORDER_COLOR } from "@/components/service-pages/shared";

interface ServiceGroup {
  name: string;
  description: string;
  primaryHref: string;
  locations: { label: string; href: string }[];
}

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    name: "Wedding Decoration Hire",
    description: "Arches, backdrops, florals and reception styling for your ceremony and reception.",
    primaryHref: "/services/wedding-decoration/brisbane",
    locations: [
      { label: "Brisbane", href: "/services/wedding-decoration/brisbane" },
      { label: "Gold Coast", href: "/services/wedding-decoration/gold-coast" },
      { label: "Sunshine Coast", href: "/services/wedding-decoration/sunshine-coast" },
      { label: "Toowoomba", href: "/services/wedding-decoration/toowoomba" },
    ],
  },
  {
    name: "Birthday Decoration Hire",
    description: "Themed backdrops, milestone neon signs and fairy lights for kids' and milestone birthdays.",
    primaryHref: "/services/birthday-decoration/brisbane",
    locations: [
      { label: "Brisbane", href: "/services/birthday-decoration/brisbane" },
      { label: "Gold Coast", href: "/services/birthday-decoration/gold-coast" },
      { label: "Sunshine Coast", href: "/services/birthday-decoration/sunshine-coast" },
      { label: "Toowoomba", href: "/services/birthday-decoration/toowoomba" },
    ],
  },
  {
    name: "Holy Communion Decoration Hire",
    description: "Backdrops, plinths and florals to style a First Holy Communion celebration.",
    primaryHref: "/services/holy-communion-decoration/brisbane",
    locations: [
      { label: "Brisbane", href: "/services/holy-communion-decoration/brisbane" },
      { label: "Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld#holy-communion" },
    ],
  },
  {
    name: "Graduation Decoration Hire",
    description: "Elegant backdrops, plinths and marquee lights for graduation celebrations and photos.",
    primaryHref: "/services/graduation-decoration/brisbane",
    locations: [
      { label: "Brisbane", href: "/services/graduation-decoration/brisbane" },
      { label: "Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld#graduation" },
    ],
  },
  {
    name: "Engagement Party Decoration Hire",
    description: "An Engaged neon sign, backdrops, a love letter table and florals for an engagement celebration.",
    primaryHref: "/services/engagement-party-decoration/brisbane",
    locations: [
      { label: "Brisbane", href: "/services/engagement-party-decoration/brisbane" },
    ],
  },
  {
    name: "Balloon Arches & Garlands",
    description: "Balloon garlands and arches styled with backdrop hire for birthdays and baby showers.",
    primaryHref: "/services/balloon-decoration/brisbane",
    locations: [{ label: "Brisbane", href: "/services/balloon-decoration/brisbane" }],
  },
  {
    name: "Baby Shower & Gender Reveal Decoration Hire",
    description: "Oh Baby and Boy or Girl backdrops, neon signs and a BABY letter dessert table.",
    primaryHref: "/services/baby-shower-decoration/brisbane",
    locations: [{ label: "Brisbane", href: "/services/baby-shower-decoration/brisbane" }],
  },
  {
    name: "Christening & Baptism Decoration Hire",
    description: "Baptism and God Bless backdrops, white plinths and a flower wreath for a christening.",
    primaryHref: "/services/christening-baptism-decoration/brisbane",
    locations: [{ label: "Brisbane", href: "/services/christening-baptism-decoration/brisbane" }],
  },
  {
    name: "18th & 21st Birthday Decoration Hire",
    description: "Neon number signs, marquee lights, a 360 photo booth and cold spark machine for milestone birthdays.",
    primaryHref: "/services/18th-21st-birthday-decoration/brisbane",
    locations: [{ label: "Brisbane", href: "/services/18th-21st-birthday-decoration/brisbane" }],
  },
  {
    name: "Corporate Event Styling & Christmas Party Hire",
    description: "Backdrops, festoon lights, cocktail tables and stage lighting for work functions and end-of-year parties.",
    primaryHref: "/services/corporate-event-styling/brisbane",
    locations: [{ label: "Brisbane", href: "/services/corporate-event-styling/brisbane" }],
  },
  {
    name: "Anniversary Decoration Hire",
    description: "Gold candelabras, elegant backdrops and plinths for a romantic or milestone anniversary.",
    primaryHref: "/services/anniversary-decoration/brisbane",
    locations: [
      { label: "Brisbane", href: "/services/anniversary-decoration/brisbane" },
      { label: "Gold Coast, Sunshine Coast & Toowoomba", href: "/services/regional-qld#anniversary" },
    ],
  },
];

const ServicesHub = () => {
  return (
    <div className="min-h-screen pt-20 font-sans" style={{ backgroundColor: CANVAS_BG }}>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 xl:px-8 pt-16 pb-12 text-center">
        <p className="text-xs font-sans mb-4 uppercase tracking-widest" style={{ color: PRIMARY }}>
          Event Decoration Hire
        </p>
        <GradientHeading
          main="Event Decoration Hire in"
          accent="Brisbane"
          className="text-3xl sm:text-4xl md:text-5xl mb-6"
        />
        <p className="text-base leading-relaxed max-w-2xl mx-auto mb-8" style={{ color: LIGHT_ACCENT_TEXT }}>
          Momentz Events supplies real, in-stock event decoration hire in Brisbane for weddings, engagement parties,
          birthdays, Holy Communions, graduations and anniversaries, delivered and set up across Brisbane, the Gold
          Coast, the Sunshine Coast and Toowoomba. Choose a service below to see what's included and get a free quote.
        </p>
        <div className="flex justify-center">
          <CtaButtons />
        </div>
      </section>

      {/* Service groups */}
      <section className="max-w-6xl mx-auto px-6 xl:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICE_GROUPS.map((group) => (
            <div
              key={group.name}
              className="p-8 rounded-2xl shadow-sm border flex flex-col"
              style={{ backgroundColor: CARD_BG, borderColor: BORDER_COLOR }}
            >
              <h2 className="text-xl font-sans mb-3" style={{ color: DARK_TEXT }}>
                <Link href={group.primaryHref} className="hover:underline">
                  {group.name}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: LIGHT_ACCENT_TEXT }}>
                {group.description}
              </p>
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: PRIMARY }}>
                Also serving
              </p>
              <div className="flex flex-wrap gap-2">
                {group.locations.map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    className="px-3 py-1.5 rounded-full text-xs border transition-colors duration-200 hover:bg-black/5"
                    style={{ borderColor: BORDER_COLOR, color: DARK_TEXT }}
                  >
                    {loc.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Hire catalogue card */}
          <div
            className="p-8 rounded-2xl shadow-sm border flex flex-col justify-center items-start"
            style={{ backgroundColor: `${PRIMARY}0D`, borderColor: BORDER_COLOR }}
          >
            <h2 className="text-xl font-sans mb-3" style={{ color: DARK_TEXT }}>
              Browse Our Full Hire Catalogue
            </h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: LIGHT_ACCENT_TEXT }}>
              Backdrops, plinths, lighting, florals, tables, chairs and more — over 100 individual items
              available to hire and combine into your own package.
            </p>
            <Link
              href="/hire"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm text-white"
              style={{ backgroundColor: PRIMARY }}
            >
              View Hire Catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="max-w-4xl mx-auto px-6 xl:px-8 pb-20" aria-labelledby="hub-guide-heading">
        <h2 id="hub-guide-heading" className="text-2xl sm:text-3xl font-sans mb-6 text-center" style={{ color: DARK_TEXT }}>
          How event decoration hire in Brisbane works
        </h2>
        <div className="space-y-8 text-base leading-relaxed" style={{ color: LIGHT_ACCENT_TEXT }}>
          <div>
            <h3 className="font-sans text-xl mb-3" style={{ color: DARK_TEXT }}>Hire the pieces, skip the buying</h3>
            <p className="mb-4">
              Event decoration hire means you rent the styling pieces for your date instead of buying decor you will
              use once. Momentz Events keeps a real inventory in Annerley, Brisbane: backdrops, arches, flower walls,
              plinths, neon signs, fairy lights, candelabras, tables, chairs and linen. Every item has its own photos
              and hire price in our <Link href="/hire" className="underline">party hire catalogue</Link>.
            </p>
            <p>
              You can hire a single piece, such as a backdrop for a kids&apos; party, or build a full setup for a
              ceremony and reception. We deliver, set up and pack down, so your venue is styled before guests arrive.
            </p>
          </div>
          <div>
            <h3 className="font-sans text-xl mb-3" style={{ color: DARK_TEXT }}>Choose your occasion</h3>
            <p className="mb-4">
              Our service pages group the pieces that suit each celebration. For a{" "}
              <Link href="/services/wedding-decoration/brisbane" className="underline">wedding</Link> that means arches,
              floral walls, gold backdrops and chair sashes. For an{" "}
              <Link href="/services/engagement-party-decoration/brisbane" className="underline">engagement party</Link> it
              is an Engaged neon sign, a love letter table and a photo backdrop. Our{" "}
              <Link href="/services/birthday-decoration/brisbane" className="underline">birthday party decorations</Link>{" "}
              cover themed backdrops for kids and neon signs and number lights for milestones.
            </p>
            <p>
              For faith and family occasions, see{" "}
              <Link href="/services/holy-communion-decoration/brisbane" className="underline">Holy Communion</Link>{" "}
              decorations. For achievements and anniversaries, see{" "}
              <Link href="/services/graduation-decoration/brisbane" className="underline">graduation</Link> and{" "}
              <Link href="/services/anniversary-decoration/brisbane" className="underline">anniversary</Link> decoration hire.
            </p>
          </div>
          <div>
            <h3 className="font-sans text-xl mb-3" style={{ color: DARK_TEXT }}>What you can hire</h3>
            <p className="mb-4">
              The catalogue covers backdrops, including themed kids&apos; backdrops and milestone birthday backdrops,
              as well as plinths and cake stands, lighting, artificial flowers, gazebos, tables, chairs, linen, candle
              holders, welcome signs, a 360 degree photo booth and special effects machines. Popular starting points
              include the <Link href="/hire/walkway-arch-hire-brisbane" className="underline">walkway arch with lights</Link>,
              the <Link href="/hire/mr-and-mrs-neon-sign-hire-brisbane" className="underline">Mr &amp; Mrs neon sign</Link>,
              the <Link href="/hire/gold-plinths-set-hire-brisbane" className="underline">gold plinths</Link> and{" "}
              <Link href="/hire/fairy-lights-hire-brisbane" className="underline">fairy lights</Link>.
            </p>
            <p>
              Not sure what works together? Tell us the occasion, your venue and roughly how many guests you expect, and
              we will suggest a combination that suits your space and budget.
            </p>
          </div>
          <div>
            <h3 className="font-sans text-xl mb-3" style={{ color: DARK_TEXT }}>Delivery across south-east Queensland</h3>
            <p>
              We deliver across Brisbane and also serve the Gold Coast, Sunshine Coast and Toowoomba. Delivery details
              depend on your venue and date, so tell us your suburb when you enquire. Planning an event outside Brisbane?
              Start with our <Link href="/services/regional-qld" className="underline">regional Queensland</Link> page.
            </p>
          </div>
          <div>
            <h3 className="font-sans text-xl mb-3" style={{ color: DARK_TEXT }}>Quotes and booking</h3>
            <p className="mb-4">
              Send us your date, venue, guest numbers and the pieces you like. We reply with a free, no-obligation quote,
              usually within 24 hours. Pricing depends on the items you choose, your date and delivery location. Weekend
              dates book out ahead of time, so we suggest enquiring 6 to 8 weeks before your event where you can, and we
              will always try to help with shorter notice where our inventory allows.
            </p>
            <p>
              You can find us at 41 Venner Road, Annerley QLD 4103, call or WhatsApp +61 411 392 930, or use our{" "}
              <Link href="/contact" className="underline">contact page</Link>. For ideas and planning tips, read the{" "}
              <Link href="/blog" className="underline">Momentz Events blog</Link>, including our{" "}
              <Link href="/blog/best-event-decor-hire-guide-2026" className="underline">event decor hire guide</Link> and{" "}
              <Link href="/blog/how-far-in-advance-book-event-decoration-hire-brisbane" className="underline">booking timeline</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-6 xl:px-8 pb-20">
        <div
          className="text-center rounded-2xl p-12"
          style={{ background: `linear-gradient(to right, ${PRIMARY}0D, ${BORDER_COLOR}0D)` }}
        >
          <h3 className="text-2xl sm:text-3xl font-dancing mb-4" style={{ color: DARK_TEXT }}>
            Not sure which service fits your event?
          </h3>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: LIGHT_ACCENT_TEXT }}>
            Tell us about your celebration and we'll recommend the right styling pieces for your venue and budget.
          </p>
          <div className="flex justify-center">
            <CtaButtons primaryLabel="Enquire Now" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesHub;
