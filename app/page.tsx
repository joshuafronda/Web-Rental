import { ImageStreamHero } from "@/components/ui/image-stream-hero";
import { HeroCarousel, type HeroCarouselItem } from "@/components/ui/hero-carousel";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GetStartedButton } from "@/components/get-started-button";

const STREAM_CDN = "https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev";

const STREAM_IMAGES = [
  {
    src: `${STREAM_CDN}/stock-images/767d99bb371a54d0d36751e8cecae43c.jpg`,
    alt: "Diver silhouetted inside a sunset seascape shaped like a profile",
  },
  {
    src: `${STREAM_CDN}/gradients/hero_gradient/hero-gradients-01.png`,
    alt: "Soft multi-tone gradient wash",
  },
  {
    src: `${STREAM_CDN}/stock-images/821d815affa6496c39cbdeeec7a84603.jpg`,
    alt: "Double-exposure portrait blended with a city skyline at dusk",
  },
  {
    src: `${STREAM_CDN}/gradients/crimson_aura/crimson-aura-02.png`,
    alt: "Crimson aura gradient",
  },
  {
    src: `${STREAM_CDN}/stock-images/937438c560ada1c83317f2c11b3454b0.jpg`,
    alt: "Motion-blurred side-profile portrait against a deep orange backdrop",
  },
  {
    src: `${STREAM_CDN}/gradients/hue-flow/hue-flow-01.png`,
    alt: "Flowing hue gradient",
  },
  {
    src: `${STREAM_CDN}/stock-images/98f89cb9994f5c382ab964062c4039db.jpg`,
    alt: "Figure holding a racket that dissolves into a swirling colourful cloud",
  },
  {
    src: `${STREAM_CDN}/gradients/moon/moon-grade-03.png`,
    alt: "Moon-toned gradient",
  },
  {
    src: `${STREAM_CDN}/stock-images/ddcbee38be8b7274e19e132d7ab35b53.jpg`,
    alt: "Hand gesture with a colourful cutout of a bird flying through the fingers",
  },
  {
    src: `${STREAM_CDN}/gradients/hero_gradient/hero-gradients-03.png`,
    alt: "Layered hero gradient",
  },
  {
    src: `${STREAM_CDN}/gradients/hue-flow/hue-flow-02.png`,
    alt: "Second flowing hue gradient",
  },
  {
    src: `${STREAM_CDN}/gradients/moon/moon-grade-05.png`,
    alt: "Deep moon-toned gradient",
  },
];

const ART = (name: string) =>
  `https://pub-45c4a3d9611041d08fe82d52599b72b0.r2.dev/primary-showcase-assets/${name}.jpg`;

const LOOKS: HeroCarouselItem[] = [
  {
    title: "Prismatic\nRift",
    image: ART("prismatic-rift-anime"),
    credit: "BY AURELIA STUDIO.",
    meta: ["SAT NOV 15", "5-10 PM", "MIAMI"],
    accent: "#7b61ff",
  },
  {
    title: "Ember\nClouds",
    image: ART("black-hole-ember-clouds"),
    credit: "BY MAISON DELACROIX.",
    meta: ["SUN NOV 16", "2-6 PM", "PARIS"],
    accent: "#ff4114",
  },
  {
    title: "Neon\nPortal",
    image: ART("neon-cave-portal-silhouette"),
    credit: "BY STUDIO VANTA.",
    meta: ["THU NOV 20", "8-11 PM", "BERLIN"],
    accent: "#00c8ff",
  },
  {
    title: "Red\nRibbon",
    image: ART("red-ribbon-typography"),
    credit: "BY CASA SOLARA.",
    meta: ["FRI NOV 21", "6-9 PM", "LISBON"],
    accent: "#e5231b",
  },
  {
    title: "Celestial\nLight",
    image: ART("celestial-light-figure"),
    credit: "BY AURELIA STUDIO.",
    meta: ["SAT NOV 22", "5-10 PM", "MIAMI"],
    accent: "#2f7bff",
  },
  {
    title: "Neon\nUplight",
    image: ART("neon-portrait-uplight"),
    credit: "BY ATELIER SUD.",
    meta: ["SUN NOV 23", "4-8 PM", "MARRAKECH"],
    accent: "#ff2f9c",
  },
  {
    title: "Indigo\nMarble",
    image: ART("indigo-liquid-marble"),
    credit: "BY OCHRE COLLECTIVE.",
    meta: ["WED NOV 26", "7-11 PM", "LAGOS"],
    accent: "#4356c8",
  },
  {
    title: "Launch\nWindow",
    image: ART("rocket-launch-gradient"),
    credit: "BY STUDIO NORTE.",
    meta: ["FRI NOV 28", "9 PM-2 AM", "SAO PAULO"],
    accent: "#14307a",
  },
  {
    title: "Cosmic\nWave",
    image: ART("astronaut-cosmic-wave"),
    credit: "BY NOIR ET CIE.",
    meta: ["SAT NOV 29", "10 PM-4 AM", "TOKYO"],
    accent: "#ff3b6b",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <ImageStreamHero
          images={STREAM_IMAGES}
          className="h-[640px] w-full bg-background"
        >
          <div className="relative z-10 flex h-full flex-col items-center justify-between py-14 text-center">
            <div className="px-6 pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Fitseconomy
              </p>
              <h1 className="mt-4 text-balance text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
                Your work,
                <br />
                front and centre.
              </h1>
            </div>
            <p className="max-w-md text-balance px-6 text-sm text-muted-foreground">
              A hero that leads with the images instead of describing them.
              Swap in your own and the corridor rebuilds around them.
            </p>
          </div>
        </ImageStreamHero>

        <section id="about" className="border-t border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              About
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Built for teams who ship visual work
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fitseconomy pairs motion-driven heroes with an editorial showcase, so
              the images do the talking. Everything below is composed from
              two drop-in components: a perspective image corridor up top,
              and a filmstrip carousel further down the page.
            </p>
          </div>
        </section>

        <section id="showcase" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Showcase
                </p>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  Featured looks
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted-foreground">
                Scroll, drag, or use the arrow keys to move through the
                strip. Each card re-grades the backdrop to its own accent.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <HeroCarousel
                items={LOOKS}
                defaultIndex={4}
                brand="FITSECONOMY"
                autoplay
                autoplayDelay={5000}
                className="h-[600px] min-h-0"
              />
            </div>
          </div>
        </section>

        <section id="cta" className="border-t border-border bg-muted/30">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 py-20 text-center">
            <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Ready to build your own?
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Drop these components into any shadcn project and swap in your
              own images, copy, and accent colours.
            </p>
            <GetStartedButton href="mailto:hello@fitseconomy.com" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
