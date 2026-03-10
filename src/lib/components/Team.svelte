<script lang="ts">
  import { Linkedin, Mail } from "lucide-svelte";
  
  const team = [
    {
      name: "Jonathan Lex",
      role: "Mitra Pengelola",
      specialty: "Hukum Perusahaan & Litigasi",
      image: "/team-1.png?v=2"
    },
    {
      name: "Sarah Chen",
      role: "Mitra Senior",
      specialty: "Hukum Properti & Perencanaan Harta",
      image: "/team-2.png?v=2"
    },
    {
      name: "Marcus Johnson",
      role: "Mitra",
      specialty: "Pembelaan Pidana & Hak Sipil",
      image: "/team-3.png?v=2"
    },
    {
      name: "Elena Rodriguez",
      role: "Rekanan Senior",
      specialty: "Hukum Keluarga",
      image: "/team-4.png?v=2"
    }
  ];
</script>

<section id="team" class="py-32 bg-navy-950 border-t border-navy-800 relative z-10">
  <div class="container mx-auto px-4">
    <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
      <div class="max-w-2xl">
        <h2 class="text-xs font-bold text-gold-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-4">
          Profesional Berdedikasi Kami <span class="w-12 h-px bg-gold-500"></span>
        </h2>
        <h3 class="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-white uppercase tracking-tighter leading-[1]">
          TEMUI<br/>
          <span class="text-slate-500">PENGACARA KAMI.</span>
        </h3>
      </div>
      <p class="text-slate-400 text-base max-w-md md:text-right font-light border-r border-gold-500 pr-6">
        Kumpulan pemikir hukum brilian yang berdedikasi untuk mencapai hasil terbaik bagi klien kami dalam ekosistem korporasi.
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {#each team as member}
        <div class="group">
          <div class="relative w-full aspect-3/4 rounded-none overflow-hidden mb-6 bg-navy-900 border border-navy-800 group-hover:border-gold-500/50 transition-all duration-500">
            <!-- Grayscale image default, color on hover -->
            <img src={member.image} alt={member.name} class="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
            
            <!-- Hover Overlay -->
            <div class="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
              <a href="#linkedin" class="w-12 h-12 bg-transparent border border-white text-white flex items-center justify-center hover:bg-white hover:text-navy-950 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#mail" class="w-12 h-12 bg-transparent border border-white text-white flex items-center justify-center hover:bg-white hover:text-navy-950 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div class="text-center md:text-left border-l-2 border-transparent group-hover:border-gold-500 pl-4 transition-colors duration-300">
            <h4 class="text-xl font-bold text-white uppercase tracking-wide group-hover:text-gold-500 transition-colors">{member.name}</h4>
            <div class="text-gold-500 font-bold mt-1 mb-2 text-xs uppercase tracking-[0.2em]">{member.role}</div>
            <p class="text-xs text-slate-400 font-light uppercase tracking-wider">{member.specialty}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
