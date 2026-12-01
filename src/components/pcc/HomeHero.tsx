import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Eyebrow } from './Site';
import { PCCinematicScene } from './PCCinematicScene';

export function HomeHero() {
  return <section className="pcc-cinematic-hero relative isolate min-h-[calc(100svh-68px)] overflow-hidden bg-ink text-primary-foreground sm:min-h-[720px] lg:min-h-[820px]">
    <div className="pcc-hero-atmosphere absolute inset-0" />
    <PCCinematicScene />
    <div className="pcc-hero-grain absolute inset-0" />
    <div className="container-pcc pointer-events-none relative z-10 flex min-h-[calc(100svh-68px)] flex-col justify-center pb-28 pt-20 sm:min-h-[720px] lg:min-h-[820px]">
      <div className="pointer-events-auto max-w-[620px] reveal">
        <Eyebrow light>PURE HYDRATION · CONSIDERED BRANDING · SRI LANKA</Eyebrow>
        <h1 className="pcc-hero-title mt-7 max-w-[9ch] text-[clamp(4rem,9.2vw,9.5rem)] uppercase">A BETTER<br /><span>FIRST</span><br />IMPRESSION.</h1>
        <p className="mt-7 max-w-[390px] text-sm leading-7 text-primary-foreground/70 md:text-base">Custom-branded bottled water, designed to make your brand part of every table, every gathering and every lasting impression.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild variant="brand" size="lg"><Link to="/request-a-quote">Create Your Bottle <ArrowUpRight /></Link></Button>
          <Button asChild variant="inverse" size="lg"><Link to="/our-work">Explore Our Work <ArrowRight /></Link></Button>
        </div>
      </div>
      <div className="pointer-events-auto absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[#062326]/35 backdrop-blur-md">
        <div className="container-pcc flex min-h-[76px] items-center justify-between gap-4">
          <div className="hidden items-center gap-5 sm:flex"><span className="pcc-hero-index">01 / 03</span><span className="h-px w-12 bg-[#b9a078]/70" /><span className="text-[10px] uppercase tracking-[.24em] text-white/55">The art of being remembered</span></div>
          <a href="#categories" className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.2em] text-white/65 hover:text-white">Discover PCC <ArrowDown size={15} /></a>
          <span className="text-[10px] uppercase tracking-[.18em] text-white/45">Pure Custom Creation · Est. Sri Lanka</span>
        </div>
      </div>
    </div>
    <span className="sr-only">A photorealistic three-dimensional custom water bottle rotates gently in a cinematic teal studio environment.</span>
  </section>;
}
