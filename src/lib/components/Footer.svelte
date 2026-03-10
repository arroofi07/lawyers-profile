<script lang="ts">
  import { Scale, MapPin, Phone, Mail } from "lucide-svelte";
</script>

<footer class="bg-navy-950 border-t-2 border-gold-500 text-slate-300 pt-20 pb-10 relative overflow-hidden">
  <!-- Edgy Geometric Background Element -->
  <div class="absolute inset-0 z-0 opacity-10 pointer-events-none">
    <div class="absolute bottom-0 right-0 w-[500px] h-[500px] border-[20px] border-gold-500/20 translate-x-1/2 translate-y-1/2 rotate-45"></div>
  </div>

  <div class="container relative z-10 mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
    <!-- Brand -->
    <div class="space-y-6 md:col-span-2">
      <a href="/" class="flex items-center gap-3 text-white font-serif font-black text-2xl tracking-tighter uppercase group">
        <div class="w-10 h-10 border border-gold-500 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
          <Scale size={20} class="text-gold-500 group-hover:text-navy-950 transition-colors" />
        </div>
        <span>LEX<span class="text-gold-500">&</span>CO</span>
      </a>
      <p class="text-sm leading-relaxed text-slate-400 max-w-sm font-light border-l border-navy-800 pl-4">
        Litigasi agresif dan arsitektur hukum presisi untuk bisnis modern sejak 2005.
      </p>
    </div>

    <!-- Quick Links -->
    <div class="space-y-6">
      <h3 class="text-white font-bold text-sm tracking-[0.2em] uppercase">Bidang Praktik</h3>
      <ul class="space-y-3 text-sm font-light text-slate-400">
        <li><a href="#practice-areas" class="hover:text-gold-500 hover:pl-2 transition-all inline-block">Hukum Perusahaan</a></li>
        <li><a href="#practice-areas" class="hover:text-gold-500 hover:pl-2 transition-all inline-block">Litigasi Komersial</a></li>
        <li><a href="#practice-areas" class="hover:text-gold-500 hover:pl-2 transition-all inline-block">Hukum Properti</a></li>
        <li><a href="#practice-areas" class="hover:text-gold-500 hover:pl-2 transition-all inline-block">Pembelaan Pidana</a></li>
      </ul>
    </div>

    <!-- Contact Info -->
    <div class="space-y-6">
      <h3 class="text-white font-bold text-sm tracking-[0.2em] uppercase">Kontak</h3>
      <ul class="space-y-4 text-sm font-light text-slate-400">
        <li class="flex items-start gap-3 group">
          <MapPin size={18} class="text-gold-500 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
          <span class="leading-relaxed">123 Legal Avenue, Suite 400<br/>Business District, Metropolis 10110</span>
        </li>
        <li class="flex items-center gap-3 group">
          <Phone size={18} class="text-gold-500 shrink-0 group-hover:scale-110 transition-transform" />
          <a href="tel:+15551234567" class="hover:text-gold-500 transition-colors">+1 (555) 123-4567</a>
        </li>
        <li class="flex items-center gap-3 group">
          <Mail size={18} class="text-gold-500 shrink-0 group-hover:scale-110 transition-transform" />
          <a href="mailto:contact@lexco.law" class="hover:text-gold-500 transition-colors">contact@lexco.law</a>
        </li>
      </ul>
    </div>
  </div>

  <div class="border-t border-navy-800 pt-8 mt-8 relative z-10">
    <div class="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-bold tracking-widest uppercase">
      <p>&copy; {new Date().getFullYear()} Lex&Co Law Firm. Hak Cipta Dilindungi.</p>
      <div class="flex gap-6 mt-4 md:mt-0">
        <a href="/privacy" class="hover:text-gold-500 transition-colors">Kebijakan Privasi</a>
        <a href="/terms" class="hover:text-gold-500 transition-colors">Syarat Layanan</a>
      </div>
    </div>
  </div>
</footer>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
