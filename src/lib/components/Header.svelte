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

<header class="fixed top-0 z-50 w-full transition-all duration-500 {isScrolled || isMobileMenuOpen ? 'bg-navy-950/95 backdrop-blur-md shadow-lg border-b border-gold-500/20 py-3' : 'bg-transparent py-5'}">
  <div class="container mx-auto px-4 flex items-center justify-between">
    <!-- Brand -->
    <a href="/" class="flex items-center gap-2 group">
      <div class="p-1.5 rounded-sm {isScrolled || isMobileMenuOpen ? 'bg-transparent' : 'bg-navy-950/40 backdrop-blur-sm'} transition-colors duration-500">
        <Scale size={28} class="text-gold-500 group-hover:scale-110 transition-transform duration-300" />
      </div>
      <span class="font-serif font-bold text-2xl tracking-wide {isScrolled || isMobileMenuOpen ? 'text-white' : 'text-white drop-shadow-md'} transition-colors duration-500">
        LEX&CO
      </span>
    </a>

    <!-- Desktop Navigation -->
    <nav class="hidden md:flex items-center gap-8">
      <a href="#about" class="text-sm font-semibold tracking-wide uppercase transition-colors duration-300 {isScrolled ? 'text-slate-300 hover:text-gold-400' : 'text-slate-200 hover:text-white drop-shadow-md'}">About</a>
      <a href="#practice-areas" class="text-sm font-semibold tracking-wide uppercase transition-colors duration-300 {isScrolled ? 'text-slate-300 hover:text-gold-400' : 'text-slate-200 hover:text-white drop-shadow-md'}">Practice Areas</a>
      <a href="#team" class="text-sm font-semibold tracking-wide uppercase transition-colors duration-300 {isScrolled ? 'text-slate-300 hover:text-gold-400' : 'text-slate-200 hover:text-white drop-shadow-md'}">Attorneys</a>
    </nav>

    <!-- CTAs & Mobile Menu Button -->
    <div class="flex items-center gap-4">
      <Button variant="default" href="#contact" class="hidden sm:inline-flex bg-gold-500 text-navy-950 hover:bg-gold-400 font-bold uppercase tracking-wider text-xs px-6 py-5 rounded-sm shadow-md transition-all hover:shadow-gold-500/20">
        Free Consultation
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
    <div class="md:hidden absolute top-full left-0 w-full bg-navy-950/95 backdrop-blur-md border-b border-t border-gold-500/20 shadow-xl overflow-hidden">
      <nav class="flex flex-col container mx-auto px-4 py-8 gap-6">
        <a href="#about" onclick={closeMobileMenu} class="text-lg font-semibold tracking-wide uppercase text-slate-200 hover:text-gold-400 transition-colors duration-300 text-center">About</a>
        <a href="#practice-areas" onclick={closeMobileMenu} class="text-lg font-semibold tracking-wide uppercase text-slate-200 hover:text-gold-400 transition-colors duration-300 text-center">Practice Areas</a>
        <a href="#team" onclick={closeMobileMenu} class="text-lg font-semibold tracking-wide uppercase text-slate-200 hover:text-gold-400 transition-colors duration-300 text-center">Attorneys</a>
        <div class="pt-6 border-t border-navy-800/50 flex justify-center w-full">
           <Button variant="default" href="#contact" onclick={closeMobileMenu} class="bg-gold-500 text-navy-950 hover:bg-gold-400 font-bold uppercase tracking-wider text-sm px-8 py-6 rounded-sm shadow-md transition-all hover:shadow-gold-500/20 w-full max-w-sm">
             Free Consultation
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
