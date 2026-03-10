<script lang="ts">
  import { ArrowUp, MessageCircle } from "lucide-svelte";
  
  // Replace with the actual WhatsApp number (include country code, omit + or leading 0s)
  const whatsappNumber = "6281234567890";
  const whatsappMessage = "Halo%20Lex&Co,%20saya%20ingin%20meminta%20konsultasi.";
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
    class="relative p-3 rounded-none bg-navy-950 border border-navy-800 text-gold-500 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition-all duration-300 group
           {isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}"
    aria-label="Scroll to top"
  >
    <ArrowUp size={24} class="group-hover:-translate-y-1 transition-transform" />
    <span class="absolute -top-12 left-1/2 -translate-x-1/2 bg-navy-950 text-white font-bold tracking-widest text-[10px] uppercase py-2 px-3 rounded-none border border-navy-800 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
      KEMBALI KE ATAS
    </span>
  </button>

 

</div>
