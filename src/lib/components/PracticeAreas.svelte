<script lang="ts">
  import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "$lib/components/ui/card";
  import { Briefcase, Building2, Users, FileText, Home, Scale } from "lucide-svelte";
  
  const practices = [
    {
      title: "Corporate Law",
      description: "Comprehensive legal services for businesses, from formation and governance to mergers and acquisitions.",
      icon: Building2
    },
    {
      title: "Commercial Litigation",
      description: "Aggressive representation in complex business disputes to protect your company's interests.",
      icon: Briefcase
    },
    {
      title: "Family Law",
      description: "Compassionate counsel for sensitive family matters, including divorce, custody, and asset division.",
      icon: Users
    },
    {
      title: "Real Estate",
      description: "Expert guidance in commercial and residential property transactions, zoning, and disputes.",
      icon: Home
    },
    {
      title: "Estate Planning",
      description: "Strategic planning to protect your legacy, including wills, trusts, and probate administration.",
      icon: FileText
    },
    {
      title: "Criminal Defense",
      description: "Vigorous defense against state and federal charges, protecting your rights and freedom.",
      icon: Scale
    }
  ];
</script>

<section id="practice-areas" class="py-24 bg-navy-50">
  <div class="container mx-auto px-4">
    <div class="text-center max-w-3xl mx-auto mb-16">
      <h2 class="text-sm font-semibold text-gold-600 uppercase tracking-wider mb-3">Our Expertise</h2>
      <h3 class="text-4xl md:text-5xl font-serif font-bold text-navy-950 mb-6">Specialized Legal Services</h3>
      <p class="text-slate-600 text-lg font-light">
        We offer sophisticated legal representation across a comprehensive range of practice areas, ensuring expert guidance tailored to your specific needs.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each practices as practice}
        <Card class="group bg-white border border-slate-200 hover:border-gold-500/50 hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-500 rounded-sm">
          <CardHeader>
            <div class="h-14 w-14 rounded-full bg-navy-950 flex items-center justify-center text-gold-400 mb-4 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-500 shadow-md">
              <svelte:component this={practice.icon} size={24} />
            </div>
            <CardTitle class="text-xl font-serif font-bold text-navy-900 group-hover:text-gold-600 transition-colors">{practice.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription class="text-base leading-relaxed text-slate-600 font-light">
              {practice.description}
            </CardDescription>
          </CardContent>
          <!-- Bottom Accent Line -->
          <div class="h-1 w-0 bg-gold-500 group-hover:w-full transition-all duration-500 rounded-b-sm"></div>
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
