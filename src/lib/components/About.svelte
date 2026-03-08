<script lang="ts">
  import { Shield, Target, Award } from "lucide-svelte";
</script>

<section id="about" class="py-24 bg-white">
  <div class="container mx-auto px-4">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <!-- Image/Visual Column -->
      <div class="relative">
        <div class="aspect-square md:aspect-[4/3] rounded-sm overflow-hidden bg-slate-100 relative shadow-2xl">
          <img src="/about-team.png?v=2" alt="Lex&Co Legal Team" class="w-full h-full object-cover" />
          <!-- Abstract overlay for modern feel -->
          <div class="absolute inset-0 bg-gradient-to-tr from-navy-900/40 to-transparent mix-blend-overlay"></div>
        </div>
        
        <!-- Floating Stat Box -->
        <div class="absolute -bottom-8 -right-8 md:-right-12 bg-navy-950 p-8 rounded-sm shadow-xl border border-gold-500/20 text-white">
          <div class="text-4xl font-bold text-gold-500 mb-2">98%</div>
          <div class="text-sm text-slate-300 font-medium uppercase tracking-wider">Success Rate</div>
        </div>
      </div>

      <!-- Content Column -->
      <div class="space-y-8">
        <div>
          <h2 class="text-sm font-semibold text-gold-600 uppercase tracking-wider mb-3">About Lex&Co</h2>
          <h3 class="text-4xl md:text-5xl font-serif font-bold text-navy-950 leading-tight">
            Commitment to Excellence in Every Case.
          </h3>
        </div>
        
        <div class="space-y-4 text-slate-600 leading-relaxed text-lg font-light">
          <p>
            Founded on principles of integrity and fierce advocacy, Lex&Co has established itself as a premier law firm handling complex legal matters for both individuals and corporations.
          </p>
          <p>
            Our approach is built on deep understanding. We don't just process cases; we engage with our clients to understand their unique situations, allowing us to craft highly tailored, effective legal strategies.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
          <div class="flex flex-col gap-3 mt-4">
            <div class="h-12 w-12 rounded-full bg-navy-50 flex items-center justify-center text-navy-900 border border-slate-200">
              <Shield size={22} />
            </div>
            <h4 class="font-bold text-navy-950 text-lg">Relentless Protection</h4>
            <p class="text-sm text-slate-500 font-light">We aggressively defend your rights and personal assets at every turn.</p>
          </div>
          
          <div class="flex flex-col gap-3 mt-4">
            <div class="h-12 w-12 rounded-full bg-navy-50 flex items-center justify-center text-navy-900 border border-slate-200">
              <Target size={22} />
            </div>
            <h4 class="font-bold text-navy-950 text-lg">Strategic Approach</h4>
            <p class="text-sm text-slate-500 font-light">Every case receives a multi-faceted approach to navigate complex legal hurdles.</p>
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
