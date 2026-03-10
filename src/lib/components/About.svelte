<script lang="ts">
  import { Shield, Target, Award } from "lucide-svelte";
</script>

<section id="about" class="py-32 bg-navy-950 border-t border-navy-800">
  <div class="container mx-auto px-4">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <!-- Image/Visual Column -->
      <div class="relative order-2 lg:order-1">
        <div class="aspect-4/5 overflow-hidden bg-navy-900 relative">
          <img src="/about-team.png?v=2" alt="Lex&Co Legal Team" class="w-full h-full object-cover grayscale opacity-80" />
          <!-- Abstract overlay for modern feel -->
          <div class="absolute inset-0 bg-linear-to-t from-navy-950 via-transparent to-transparent"></div>
          
          <!-- Edgy Design Element -->
          <div class="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-gold-500 -mt-4 -mr-4"></div>
        </div>
        
        <!-- Floating Stat Box -->
        <div class="absolute -bottom-10 left-10 max-w-[200px] bg-navy-900 p-8 border-l-4 border-gold-500 text-white shadow-2xl">
          <div class="text-5xl font-black text-white mb-2 tracking-tighter">98<span class="text-gold-500">%</span></div>
          <div class="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-tight">Tingkat<br/>Keberhasilan</div>
        </div>
      </div>

      <!-- Content Column -->
      <div class="space-y-10 order-1 lg:order-2">
        <div>
          <h2 class="text-xs font-bold text-gold-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-4">
             <span class="w-12 h-px bg-gold-500"></span> Tentang Lex&Co
          </h2>
          <h3 class="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-white leading-[1.1] uppercase tracking-tighter">
            KOMITMEN PADA<br/><span class="text-slate-500">KEUNGGULAN.</span>
          </h3>
        </div>
        
        <div class="space-y-6 text-slate-400 leading-relaxed text-lg font-light">
          <p>
            Didirikan atas prinsip integritas dan advokasi yang tangguh, Lex&Co memantapkan dirinya sebagai litigator utama yang menangani sengketa hukum di sektor korporasi modern, memadukan hukum tradisional dengan strategi mutakhir.
          </p>
          <p class="border-l border-navy-800 pl-6 text-slate-500 text-base">
            Kami secara agresif mempertahankan hak dan aset perusahaan Anda. Pendekatan kami dibangun atas presisi logis dan ketahanan.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-navy-800">
          <div class="flex flex-col gap-4 group">
            <div class="text-gold-500 group-hover:text-white transition-colors">
              <Shield size={32} strokeWidth={1.5} />
            </div>
            <h4 class="font-bold text-white text-lg tracking-wide uppercase">Tangguh</h4>
            <p class="text-sm text-slate-500 font-light leading-relaxed">Eksekusi agresif di setiap fase litigasi komersial.</p>
          </div>
          
          <div class="flex flex-col gap-4 group">
            <div class="text-gold-500 group-hover:text-white transition-colors">
              <Target size={32} strokeWidth={1.5} />
            </div>
            <h4 class="font-bold text-white text-lg tracking-wide uppercase">Strategis</h4>
            <p class="text-sm text-slate-500 font-light leading-relaxed">Arsitektur hukum yang presisi untuk akuisisi bisnis global.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
