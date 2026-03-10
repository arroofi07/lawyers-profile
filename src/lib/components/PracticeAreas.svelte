<script lang="ts">
  import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "$lib/components/ui/card";
  import { Briefcase, Building2, Users, FileText, Home, Scale } from "lucide-svelte";
  
  const practices = [
    {
      title: "Hukum Perusahaan",
      description: "Layanan hukum komprehensif untuk bisnis, dari pembentukan dan tata kelola hingga merger dan akuisisi.",
      icon: Building2
    },
    {
      title: "Litigasi Komersial",
      description: "Representasi agresif dalam sengketa bisnis yang kompleks untuk melindungi kepentingan perusahaan Anda.",
      icon: Briefcase
    },
    {
      title: "Hukum Keluarga",
      description: "Nasihat yang penuh kasih untuk masalah keluarga yang sensitif, termasuk perceraian, hak asuh, dan pembagian harta.",
      icon: Users
    },
    {
      title: "Hukum Properti",
      description: "Panduan ahli dalam transaksi properti komersial dan residensial, zonasi, dan sengketa lahan.",
      icon: Home
    },
    {
      title: "Perencanaan Harta & Warisan",
      description: "Perencanaan strategis untuk melindungi aset Anda, termasuk surat wasiat, perwalian, dan administrasi warisan.",
      icon: FileText
    },
    {
      title: "Pembelaan Pidana",
      description: "Pembelaan kuat terhadap tuduhan pidana negara maupun federal, melindungi hak dan kebebasan Anda.",
      icon: Scale
    }
  ];
</script>

<section id="practice-areas" class="py-32 bg-navy-950 relative overflow-hidden">
  <!-- Edgy Background Element -->
  <div class="absolute top-0 right-0 w-1/2 h-full bg-navy-900/30 -skew-x-12 transform origin-top-right"></div>
  
  <div class="container relative z-10 mx-auto px-4">
    <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
      <div class="max-w-2xl">
        <h2 class="text-xs font-bold text-gold-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-4">
          Bidang Praktik <span class="w-12 h-px bg-gold-500"></span>
        </h2>
        <h3 class="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-white uppercase tracking-tighter leading-[1] mb-6">
          LAYANAN HUKUM<br/>
          <span class="text-slate-500">KHUSUS.</span>
        </h3>
      </div>
      <div class="max-w-md">
        <p class="text-slate-400 text-base font-light border-l border-gold-500 pl-6">
          Kami menawarkan representasi hukum yang canggih di berbagai bidang praktik, memberikan panduan ahli yang disesuaikan dengan tantangan bisnis modern.
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-navy-800">
      {#each practices as practice}
        <Card class="group bg-navy-950/50 backdrop-blur-sm border-r border-b border-navy-800 hover:bg-navy-900 transition-all duration-300 rounded-none shadow-none relative overflow-hidden h-full">
          <!-- Hover Accent Line (Top) -->
          <div class="absolute top-0 left-0 w-0 h-1 bg-gold-500 group-hover:w-full transition-all duration-500 ease-out z-10"></div>
          
          <CardHeader class="pt-10 pb-4 relative z-10">
            <div class="h-14 w-14 border border-navy-800 bg-navy-950 flex items-center justify-center text-gold-500 mb-6 group-hover:text-white group-hover:bg-gold-500 transition-all duration-300 shadow-none">
              <svelte:component this={practice.icon} size={24} strokeWidth={1.5} />
            </div>
            <CardTitle class="text-xl font-bold text-white tracking-wide uppercase transition-colors">{practice.title}</CardTitle>
          </CardHeader>
          <CardContent class="pb-10 relative z-10">
            <CardDescription class="text-sm leading-relaxed text-slate-400 font-light">
              {practice.description}
            </CardDescription>
          </CardContent>
          <!-- Subtle subtle hover effect -->
          <div class="absolute -bottom-10 -right-10 text-navy-800 opacity-20 group-hover:opacity-40 group-hover:scale-150 transition-all duration-700 pointer-events-none">
             <svelte:component this={practice.icon} size={150} />
          </div>
        </Card>
      {/each}
    </div>
  </div>
</section>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
