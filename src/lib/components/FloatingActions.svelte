<script lang="ts">
  import { ArrowUp, MessageCircle } from "lucide-svelte";
  
  // Replace with the actual WhatsApp number (include country code, omit + or leading 0s)
  const whatsappNumber = "6281234567890";
  const whatsappMessage = "Hello%20Lex&Co,%20I%20would%20like%20to%20request%20a%20consultation.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  let isScrolled = $state(false);

  function handleScroll() {
    isScrolled = window.scrollY > 300;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<svelte:window onscroll={handleScroll} />

<div class="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
  
  <!-- Scroll to Top Button (Appears on scroll) -->
  <button 
    onclick={scrollToTop}
    class="relative p-3 rounded-full bg-navy-900 border border-gold-500/30 text-gold-500 shadow-xl hover:bg-navy-800 hover:border-gold-500 transition-all duration-300 group
           {isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}"
    aria-label="Scroll to top"
  >
    <ArrowUp size={24} class="group-hover:-translate-y-1 transition-transform" />
    <span class="absolute -top-10 left-1/2 -translate-x-1/2 bg-navy-950 text-gold-500 text-xs py-1 px-2 rounded-sm border border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
      Back to top
    </span>
  </button>

 

</div>
