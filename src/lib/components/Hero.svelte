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
      <div class="inline-flex items-center border border-gold-500/50 bg-navy-950/80 px-4 py-2 text-sm text-gold-400 backdrop-blur-md mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <span class="flex h-2 w-2 bg-gold-500 mr-3 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
        <span class="tracking-[0.2em] font-bold text-[10px] uppercase">Keunggulan dalam Representasi Hukum</span>
      </div>
      
      <h1 class="text-5xl md:text-7xl lg:text-[7.5rem] font-serif font-black tracking-tighter text-white leading-none animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 fill-mode-both uppercase">
        PERTANAHKAN<br/>
        <span class="text-gold-500 block mt-2">HAK ANDA.</span>
      </h1>
      
      <p class="text-xl md:text-2xl text-slate-400 leading-relaxed max-w-2xl font-light animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 fill-mode-both border-l-2 border-gold-500 pl-6">
        Menyediakan nasihat strategis dan perlindungan agresif untuk masalah hukum yang kompleks. Advokasi berorientasi hasil yang dapat Anda percaya di ekosistem bisnis modern.
      </p>
      
      <div class="flex flex-col sm:flex-row gap-0 sm:gap-4 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
        <Button href="#contact" size="lg" class="bg-gold-500 text-navy-950 hover:bg-gold-600 hover:text-white text-sm tracking-widest px-10 h-16 font-bold uppercase transition-all rounded-none shadow-none">
          Minta Konsultasi
          <ArrowRight class="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button href="#practice-areas" variant="outline" size="lg" class="border-white/20 text-white hover:bg-white hover:text-navy-950 text-sm tracking-widest px-10 h-16 rounded-none backdrop-blur-sm bg-transparent transition-colors font-bold uppercase mt-4 sm:mt-0">
          Jelajahi Layanan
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
