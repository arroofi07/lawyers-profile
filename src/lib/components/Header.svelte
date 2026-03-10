<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { Scale, Menu, X } from "lucide-svelte";
  
  let isScrolled = $state(false);
  let isMobileMenuOpen = $state(false);

  function handleScroll() {
    isScrolled = window.scrollY > 50;
  }

  function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
  }

  function closeMobileMenu() {
    isMobileMenuOpen = false;
  }
</script>

<svelte:window onscroll={handleScroll} />

<header class="fixed top-0 z-50 w-full transition-all duration-500 {isScrolled || isMobileMenuOpen ? 'bg-navy-950/95 backdrop-blur-md shadow-sm border-b border-navy-800 py-3' : 'bg-transparent py-5'}">
  <div class="container mx-auto px-4 flex items-center justify-between">
    <!-- Brand -->
    <a href="/" class="flex items-center gap-2 group">
      <div class="p-1.5 rounded-none border border-gold-500/30 {isScrolled || isMobileMenuOpen ? 'bg-transparent' : 'bg-navy-950/40 backdrop-blur-sm'} transition-colors duration-500 group-hover:bg-gold-500/10">
        <Scale size={28} class="text-gold-500 group-hover:scale-110 transition-transform duration-300" />
      </div>
      <span class="font-serif font-black text-2xl tracking-tighter uppercase {isScrolled || isMobileMenuOpen ? 'text-white' : 'text-white drop-shadow-md'} transition-colors duration-500">
        LEX<span class="text-gold-500">&</span>CO
      </span>
    </a>

    <!-- Desktop Navigation -->
    <nav class="hidden md:flex items-center gap-8">
      <a href="#about" class="text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 {isScrolled ? 'text-slate-400 hover:text-white' : 'text-slate-200 hover:text-gold-400 drop-shadow-md'}">Tentang Kami</a>
      <a href="#practice-areas" class="text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 {isScrolled ? 'text-slate-400 hover:text-white' : 'text-slate-200 hover:text-gold-400 drop-shadow-md'}">Bidang Praktik</a>
      <a href="#team" class="text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 {isScrolled ? 'text-slate-400 hover:text-white' : 'text-slate-200 hover:text-gold-400 drop-shadow-md'}">Tim Kami</a>
    </nav>

    <!-- CTAs & Mobile Menu Button -->
    <div class="flex items-center gap-4">
      <Button variant="default" href="#contact" class="hidden sm:inline-flex bg-white text-navy-950 hover:bg-gold-400 hover:text-white font-bold uppercase tracking-widest text-xs px-6 py-5 rounded-none shadow-none transition-all border border-transparent hover:border-gold-500">
        Konsultasi Gratis
      </Button>
      <button onclick={toggleMobileMenu} class="md:hidden p-2 text-white hover:text-gold-400 transition-colors" aria-label="Toggle Menu">
        {#if isMobileMenuOpen}
          <X size={28} />
        {:else}
          <Menu size={28} />
        {/if}
      </button>
    </div>
  </div>

  <!-- Mobile Navigation Overlay -->
  {#if isMobileMenuOpen}
    <div class="md:hidden absolute top-full left-0 w-full bg-navy-950/95 backdrop-blur-md border-b border-t border-navy-800 shadow-2xl overflow-hidden">
      <nav class="flex flex-col container mx-auto px-4 py-8 gap-6">
        <a href="#about" onclick={closeMobileMenu} class="text-sm font-bold tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-300 text-center">Tentang Kami</a>
        <a href="#practice-areas" onclick={closeMobileMenu} class="text-sm font-bold tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-300 text-center">Bidang Praktik</a>
        <a href="#team" onclick={closeMobileMenu} class="text-sm font-bold tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-300 text-center">Tim Kami</a>
        <div class="pt-6 border-t border-navy-800/50 flex justify-center w-full">
           <Button variant="default" href="#contact" onclick={closeMobileMenu} class="bg-white text-navy-950 hover:bg-gold-400 hover:text-white font-bold uppercase tracking-widest text-xs px-8 py-6 rounded-none shadow-none transition-all w-full max-w-sm">
             Konsultasi Gratis
           </Button>
        </div>
      </nav>
    </div>
  {/if}
</header>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
