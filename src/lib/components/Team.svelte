<script lang="ts">
  import { Linkedin, Mail } from "lucide-svelte";
  
  const team = [
    {
      name: "Jonathan Lex",
      role: "Managing Partner",
      specialty: "Corporate Law & Litigation",
      image: "/team-1.png?v=2"
    },
    {
      name: "Sarah Chen",
      role: "Senior Partner",
      specialty: "Real Estate & Estate Planning",
      image: "/team-2.png?v=2"
    },
    {
      name: "Marcus Johnson",
      role: "Partner",
      specialty: "Criminal Defense & Civil Rights",
      image: "/team-3.png?v=2"
    },
    {
      name: "Elena Rodriguez",
      role: "Senior Associate",
      specialty: "Family Law",
      image: "/team-4.png?v=2"
    }
  ];
</script>

<section id="team" class="py-24 bg-white">
  <div class="container mx-auto px-4">
    <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
      <div class="max-w-2xl">
        <h2 class="text-sm font-semibold text-gold-600 uppercase tracking-wider mb-3">Our Dedicated Professionals</h2>
        <h3 class="text-4xl md:text-5xl font-serif font-bold text-navy-950">Meet Our Attorneys</h3>
      </div>
      <p class="text-slate-600 text-lg max-w-md md:text-right font-light">
        A collective of brilliant legal minds dedicated to achieving the best possible results for our clients.
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {#each team as member}
        <div class="group">
          <div class="relative w-full aspect-[3/4] rounded-sm overflow-hidden mb-6 bg-slate-100 shadow-md group-hover:shadow-2xl transition-all duration-500">
            <img src={member.image} alt={member.name} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            
            <!-- Hover Overlay -->
            <div class="absolute inset-0 bg-navy-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
              <a href="#linkedin" class="w-10 h-10 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center hover:bg-gold-400 hover:scale-110 transition-all shadow-lg">
                <Linkedin size={20} />
              </a>
              <a href="#mail" class="w-10 h-10 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center hover:bg-gold-400 hover:scale-110 transition-all shadow-lg">
                <Mail size={20} />
              </a>
            </div>
            
            <!-- Bottom accent edge -->
            <div class="absolute bottom-0 left-0 w-full h-1 bg-gold-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
          </div>
          
          <div class="text-center md:text-left">
            <h4 class="text-2xl font-serif font-bold text-navy-950 group-hover:text-gold-600 transition-colors">{member.name}</h4>
            <div class="text-gold-600 font-semibold mt-1 mb-2 text-sm uppercase tracking-wider">{member.role}</div>
            <p class="text-sm text-slate-500 font-light">{member.specialty}</p>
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
