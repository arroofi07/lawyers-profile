<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Textarea } from "$lib/components/ui/textarea";
  import { Label } from "$lib/components/ui/label";
  import { Scale } from "lucide-svelte";
  
  let isLoading = $state(false);
  
  function handleSubmit(event: Event) {
    event.preventDefault();
    isLoading = true;
    setTimeout(() => {
      isLoading = false;
      alert("Consultation request sent successfully. We will contact you soon.");
      (event.target as HTMLFormElement).reset();
    }, 1500);
  }
</script>

<section id="contact" class="py-24 bg-navy-950 text-slate-100 relative overflow-hidden">
  <!-- Subtle textured background/gradient -->
  <div class="absolute inset-0 z-0 opacity-40">
    <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-600/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
    <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-navy-800/40 rounded-full blur-[80px] -translate-x-1/4 translate-y-1/4"></div>
  </div>

  <div class="container relative z-10 mx-auto px-4">
    <div class="max-w-5xl mx-auto bg-navy-900 border border-gold-500/20 rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row">
      
      <!-- Contact Info Panel -->
      <div class="w-full md:w-5/12 bg-navy-800 p-8 lg:p-12 flex flex-col justify-between border-r border-navy-900/50">
        <div>
          <h3 class="text-3xl font-serif font-bold text-white mb-3">Request a Consultation</h3>
          <p class="text-slate-400 mb-10 font-light text-lg">Take the first step towards resolving your legal matters. Our team is ready to listen.</p>
          
          <div class="space-y-6">
            <div class="bg-navy-950/50 p-6 rounded-sm border border-gold-500/10 hover:border-gold-500/30 transition-colors">
              <h4 class="text-gold-500 font-semibold mb-2 tracking-wide uppercase text-sm">Office Hours</h4>
              <p class="text-slate-300 font-light leading-relaxed">Monday - Friday: 8:00 AM - 6:00 PM<br/>Saturday - Sunday: By Appointment</p>
            </div>
            
            <div class="bg-navy-950/50 p-6 rounded-sm border border-gold-500/10 hover:border-gold-500/30 transition-colors">
              <h4 class="text-gold-500 font-semibold mb-2 tracking-wide uppercase text-sm">24/7 Emergency Support</h4>
              <p class="text-slate-300 font-light leading-relaxed">For urgent criminal defense matters, call our emergency line anytime.</p>
            </div>
          </div>
        </div>
        
        <div class="mt-12 flex items-center gap-3 opacity-60">
          <Scale size={28} class="text-gold-500" />
          <span class="font-serif font-bold text-xl tracking-wider">LEX&CO</span>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="w-full md:w-7/12 p-8 lg:p-12 bg-navy-950">
        <form onsubmit={handleSubmit} class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <Label class="text-slate-300 font-medium tracking-wide" for="first-name">First Name</Label>
              <Input id="first-name" class="bg-navy-900 border-navy-800 text-white focus:border-gold-500 focus:ring-gold-500/20 h-12 rounded-sm" required />
            </div>
            <div class="space-y-2">
              <Label class="text-slate-300 font-medium tracking-wide" for="last-name">Last Name</Label>
              <Input id="last-name" class="bg-navy-900 border-navy-800 text-white focus:border-gold-500 focus:ring-gold-500/20 h-12 rounded-sm" required />
            </div>
          </div>
          
          <div class="space-y-2">
            <Label class="text-slate-300 font-medium tracking-wide" for="email">Email Address</Label>
            <Input type="email" id="email" class="bg-navy-900 border-navy-800 text-white focus:border-gold-500 focus:ring-gold-500/20 h-12 rounded-sm" required />
          </div>
          
          <div class="space-y-2">
            <Label class="text-slate-300 font-medium tracking-wide" for="phone">Phone Number</Label>
            <Input type="tel" id="phone" class="bg-navy-900 border-navy-800 text-white focus:border-gold-500 focus:ring-gold-500/20 h-12 rounded-sm" />
          </div>
          
          <div class="space-y-2">
            <Label class="text-slate-300 font-medium tracking-wide" for="message">How can we help you?</Label>
            <Textarea id="message" rows={5} class="bg-navy-900 border-navy-800 text-white focus:border-gold-500 focus:ring-gold-500/20 resize-none rounded-sm" placeholder="Briefly describe your legal issue..." required />
          </div>
          
          <Button type="submit" disabled={isLoading} class="w-full bg-gold-500 text-navy-950  hover:bg-gold-400 h-14 text-sm font-semibold transition-all rounded-sm shadow-lg shadow-gold-500/10 mt-4">
            {isLoading ? 'Sending Request...' : 'Request Confidential Consultation'}
          </Button>
          <p class="text-xs text-slate-500 text-center mt-6 font-light leading-relaxed">
            Disclaimer: The use of the internet or this form for communication with the firm or any individual member of the firm does not establish an attorney-client r
            
            
            
            elationship.
          </p>
        </form>
      </div>
    </div>
  </div>
</section>

<style>
  .font-serif {
    font-family: var(--font-serif);
  }
</style>
