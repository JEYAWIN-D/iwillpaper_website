import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/content/site.config';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Scroll3DEntry } from '@/components/motion/Scroll3D';

export function StorySection() {
  return (
    <section aria-labelledby="story-heading" className="py-24 lg:py-32 bg-milk">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          {/* Left Photo in 3D-Tilting Frame + Film Play Slot */}
          <div className="lg:col-span-6">
            <Scroll3DEntry mode="story">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-xl">
                <ImageSlot
                  filename="story-factory.jpg"
                  alt="Wide interior of a clean packaging production floor with printing machine in the background"
                  width={2400}
                  height={1600}
                  className="rounded-xl"
                />
                {/* Future Plant Film Play Button Slot */}
                <Link
                  href="/capabilities"
                  aria-label="Explore manufacturing capabilities"
                  className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/90 backdrop-blur-md px-4 py-2.5 text-xs font-semibold text-ink shadow-md hover:border-accent hover:text-accent transition-colors"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                  <span>Plant Tour (Coming Soon)</span>
                </Link>
              </div>
            </Scroll3DEntry>
          </div>

          {/* Right Story & Vision */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Why IWill</p>
            <h2
              id="story-heading"
              className="font-heading text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl leading-tight"
            >
              Plan better. Pack smarter. Deliver on time.
            </h2>
            <p className="text-base leading-relaxed text-grey">
              {siteConfig.company.foundersNote} Operating from Hosur, Tamil Nadu, we manufacture
              printed duplex boxes, corrugated shippers, straw board boxes, hand-made rigid boxes,
              partitions, punched foam materials, paper carry bags, tags, posters, catalogs, and
              header cards.
            </p>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1.5">
                Our Vision
              </p>
              <p className="font-heading text-base font-semibold text-ink">
                {siteConfig.company.vision}
              </p>
            </div>
            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-hover"
              >
                <span className="link-underline">Know more about us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
