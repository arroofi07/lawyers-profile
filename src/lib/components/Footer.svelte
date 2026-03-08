<script lang="ts">
  import { Scale, MapPin, Phone, Mail } from "lucide-svelte";
</script>

<footer class="bg-navy-950 border-t border-navy-800 text-slate-300 pt-16 pb-8">
  <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
    <!-- Brand -->
    <div class="space-y-4 md:col-span-2">
      <a href="/" class="flex items-center gap-2 text-white font-serif font-bold text-2xl tracking-wide">
        <Scale size={32} class="text-gold-500" />
        <span>LEX&CO</span>
      </a>
      <p class="text-sm leading-relaxed text-slate-400 max-w-sm font-light">
        Providing exceptional legal counsel and aggressive representation with a commitment to integrity and client success since 2005.
      </p>
    </div>

    <!-- Quick Links -->
    <div class="space-y-4">
      <h3 class="text-white font-serif font-bold text-lg tracking-wide">Practice Areas</h3>
      <ul class="space-y-2 text-sm font-light">
        <li><a href="#practice-areas" class="hover:text-gold-400 transition-colors inline-block py-1">Corporate Law</a></li>
        <li><a href="#practice-areas" class="hover:text-gold-400 transition-colors inline-block py-1">Commercial Litigation</a></li>
        <li><a href="#practice-areas" class="hover:text-gold-400 transition-colors inline-block py-1">Real Estate</a></li>
        <li><a href="#practice-areas" class="hover:text-gold-400 transition-colors inline-block py-1">Criminal Defense</a></li>
      </ul>
    </div>

    <!-- Contact Info -->
    <div class="space-y-4">
      <h3 class="text-white font-serif font-bold text-lg tracking-wide">Contact</h3>
      <ul class="space-y-4 text-sm font-light">
        <li class="flex items-start gap-3 group">
          <MapPin size={18} class="text-gold-500 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
          <span class="leading-relaxed">123 Legal Avenue, Suite 400<br/>Business District, Metropolis 10110</span>
        </li>
        <li class="flex items-center gap-3 group">
          <Phone size={18} class="text-gold-500 shrink-0 group-hover:scale-110 transition-transform" />
          <a href="tel:+15551234567" class="hover:text-gold-400 transition-colors">+1 (555) 123-4567</a>
        </li>
        <li class="flex items-center gap-3 group">
          <Mail size={18} class="text-gold-500 shrink-0 group-hover:scale-110 transition-transform" />
          <a href="mailto:contact@lexco.law" class="hover:text-gold-400 transition-colors">contact@lexco.law</a>
        </li>
      </ul>
    </div>
  </div>

  <div class="border-t border-navy-800 pt-8 mt-8">
    <div class="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-light">
      <p>&copy; {new Date().getFullYear()} Lex&Co Law Firm. All rights reserved.</p>
      <div class="flex gap-6 mt-4 md:mt-0">
        <a href="/privacy" class="hover:text-gold-400 transition-colors">Privacy Policy</a>
        <a href="/terms" class="hover:text-gold-400 transition-colors">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
