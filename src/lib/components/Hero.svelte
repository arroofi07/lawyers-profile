<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { ArrowRight } from "lucide-svelte";
</script>

<section id="hero" class="relative bg-navy-950 text-white overflow-hidden py-32 md:py-48 min-h-[90vh] flex items-center">
  <!-- Background Image with Overlay -->
  <div class="absolute inset-0 z-0">
    <img src="/hero-bg.png?v=2" alt="Lex&Co Law Firm Office" class="w-full h-full object-cover object-center" />
    <div class="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-950/80 to-navy-900/40"></div>
  </div>

  <div class="container relative z-10 mx-auto px-4 text-center md:text-left">
    <div class="max-w-3xl space-y-8">
      <div class="inline-flex items-center rounded-full border border-gold-500/30 bg-navy-900/50 px-4 py-1.5 text-sm text-gold-400 backdrop-blur-md mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <span class="flex h-2 w-2 rounded-full bg-gold-500 mr-2 shadow-[0_0_8px_rgba(212,175,55,0.8)]"></span>
        <span class="tracking-wide uppercase text-xs font-semibold">Excellence in Legal Representation</span>
      </div>
      
      <h1 class="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-white leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 fill-mode-both">
        Defend Your Rights.<br/>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-200">Secure Your Legacy.</span>
      </h1>
      
      <p class="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl font-light animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 fill-mode-both">
        Providing strategic and aggressive counsel for complex legal matters. Results-driven advocacy you can trust.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-5 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
        <Button href="#contact" size="lg" class="bg-gold-500 text-navy-950 hover:bg-gold-400 text-lg px-8 h-14 font-semibold group transition-all rounded-sm shadow-lg shadow-gold-500/20">
          Request Consultation
          <ArrowRight class="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button href="#practice-areas" variant="outline" size="lg" class="border-slate-500 text-white hover:bg-white hover:text-navy-950 text-lg px-8 h-14 rounded-sm backdrop-blur-sm bg-black/10 transition-colors">
          Explore Services
        </Button>
      </div>
    </div>
  </div>
</section>

<style>
  /* Premium typography mapped from layout.css */
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
