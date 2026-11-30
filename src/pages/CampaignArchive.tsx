import { Link, useNavigate } from 'react-router-dom';
import { CampaignImageSlot } from '../components/media/CampaignImageSlot.tsx';
import ShinyText from '../components/motion/ShinyText.tsx';
import LiquidButton from '../components/ui/LiquidButton';

const COLLECTION_STUDIES = [
  {
    id: 'monolith',
    number: '01',
    name: 'MONOLITH',
    line: 'Carved from shadow.',
    description: 'A study in mineral weight, clean tension and the quiet precision of a single silhouette.',
    editorialKey: 'monolith-editorial-01',
    detailKey: 'monolith-detail-01',
    material: 'VOLCANIC / OBSIDIAN',
  },
  {
    id: 'lumen',
    number: '02',
    name: 'LUMEN',
    line: 'Light as structure.',
    description: 'Pearl surfaces and refractive edges, observed where hard architecture meets open water.',
    editorialKey: 'lumen-editorial-01',
    detailKey: 'lumen-detail-01',
    material: 'PEARL / SEA GLASS',
  },
  {
    id: 'strata',
    number: '03',
    name: 'STRATA',
    line: 'Time, in layers.',
    description: 'Tonal folds and tactile construction translated from the geometry of sediment and stone.',
    editorialKey: 'strata-editorial-01',
    detailKey: 'strata-detail-01',
    material: 'OCHRE / SIENNA',
  },
];

export function CampaignArchive() {
  const navigate = useNavigate();

  return (
    <div className="campaign-archive min-h-screen bg-pearl-50 text-abyss-950">
      <section className="relative overflow-hidden bg-abyss-950 text-pearl-50" aria-labelledby="campaign-title">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="relative z-10 max-w-xl">
            <ShinyText
              text="CAMPAIGN ARCHIVE / 001"
              color="#b8a893"
              shineColor="#fffdf7"
              speed={2.4}
              trigger="view"
              className="font-mono text-[10px] uppercase tracking-[0.24em]"
            />
            <h1 id="campaign-title" className="mt-7 font-display text-5xl font-normal leading-[0.98] tracking-tight text-pearl-50 sm:text-6xl lg:text-7xl">
              Form, studied
              <span className="mt-2 block italic text-sand-300">in water.</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-8 text-pearl-200/75 md:text-lg">
              An ongoing visual archive of material, movement and silhouette. Three collections, each approached as its own architectural language.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <LiquidButton
                className="border-pearl-100/40 bg-transparent text-pearl-50 [--color-background:transparent] [--color-foreground:#f7f3ec] [--color-primary:#f7f3ec] [--color-primary-foreground:#1e1e26] [--color-ring:#f7f3ec]"
                onClick={() => navigate('/collections')}
              >
                Explore the collections
              </LiquidButton>
              <Link to="/journal" className="group inline-flex items-center gap-3 py-3 text-xs font-medium uppercase tracking-[0.18em] text-pearl-200/70 transition-colors hover:text-pearl-50">
                Read the journal
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
              </Link>
            </div>
            <div className="mt-16 flex items-center gap-4 border-t border-pearl-50/15 pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-pearl-200/50">
              <span>FIELD NOTES</span>
              <span aria-hidden="true" className="h-px w-10 bg-pearl-50/25" />
              <span>THREE STUDIES</span>
              <span className="ml-auto">2026 — 01</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 border border-pearl-50/10" aria-hidden="true" />
            <CampaignImageSlot assetKey="campaign-hero-01" priority className="w-full" />
            <p className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-pearl-100/45">
              <span>OPENING FRAME</span>
              <span>01 / 09</span>
            </p>
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-pearl-50/10" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28" aria-labelledby="collection-studies-title">
        <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sand-600">THE COLLECTION STUDIES / 01—03</p>
            <h2 id="collection-studies-title" className="mt-4 max-w-2xl font-display text-4xl leading-tight text-sand-950 md:text-5xl">
              Three expressions.
              <span className="block italic text-sand-500">One point of view.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-sand-600">
            Different material atmospheres, held together by restraint, proportion and functional form.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-5">
          {COLLECTION_STUDIES.map((study) => (
            <article key={study.id} className="group min-w-0">
              <Link to={`/collections/${study.id}`} className="block">
                <div className="relative">
                  <CampaignImageSlot assetKey={study.editorialKey} className="transition-transform duration-500 group-hover:-translate-y-1" />
                  <span className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.16em] text-white/80 drop-shadow">
                    {study.number} / 03
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-sand-300 py-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-sand-500">{study.material}</p>
                    <h3 className="mt-2 font-display text-2xl text-sand-950">{study.name}</h3>
                    <p className="mt-1 text-sm italic text-sand-600">{study.line}</p>
                  </div>
                  <span aria-hidden="true" className="mt-3 text-xl text-sand-500 transition-transform group-hover:translate-x-1">↗</span>
                </div>
              </Link>
              <p className="max-w-sm pt-4 text-sm leading-7 text-sand-600">{study.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-pearl-200/70 py-20 md:py-28" aria-labelledby="construction-title">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sand-600">MATERIAL / CONSTRUCTION</p>
              <h2 id="construction-title" className="mt-4 font-display text-4xl leading-tight text-sand-950 md:text-5xl">
                Beauty is built
                <span className="block italic text-sand-500">from the inside.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-8 text-sand-700">
                A closer look at the decisions that shape each collection: the edge, the fold, the meeting of fabric and form.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {COLLECTION_STUDIES.map((study) => (
                <div key={study.detailKey} className="min-w-0">
                  <CampaignImageSlot assetKey={study.detailKey} />
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-sand-600">{study.name} / DETAIL</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center" aria-labelledby="people-process-title">
        <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-4">
          <CampaignImageSlot assetKey="cast-study-01" />
          <div className="pb-8">
            <CampaignImageSlot assetKey="atelier-process-01" />
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-sand-500">MATERIAL / MAKING</p>
          </div>
        </div>
        <div className="lg:pl-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sand-600">PEOPLE / PROCESS</p>
          <h2 id="people-process-title" className="mt-4 font-display text-4xl leading-tight text-sand-950 md:text-5xl">
            The body.
            <span className="block italic text-sand-500">The material.</span>
            <span className="block">The maker.</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-8 text-sand-600">
            SOLUN is considered through the people who wear it and the hands that shape it. This archive will grow with the campaign: individual portraits, textile studies and moments from the atelier.
          </p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-3 border-b border-sand-400 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sand-800 transition-colors hover:border-sand-900 hover:text-sand-950">
            Discover the SOLUN approach
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="bg-sand-950 px-6 py-20 text-pearl-50 md:py-24" aria-labelledby="archive-close-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sand-400">END OF FRAME / BEGIN AGAIN</p>
            <h2 id="archive-close-title" className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-5xl">
              Continue into
              <span className="block italic text-sand-300">the collection.</span>
            </h2>
          </div>
          <LiquidButton
            className="self-start border-pearl-100/40 bg-transparent text-pearl-50 [--color-foreground:#f7f3ec] [--color-primary:#f7f3ec] [--color-primary-foreground:#1e1e26] [--color-ring:#f7f3ec] md:self-auto"
            onClick={() => navigate('/collections')}
          >
            View all pieces
          </LiquidButton>
        </div>
      </section>
    </div>
  );
}
