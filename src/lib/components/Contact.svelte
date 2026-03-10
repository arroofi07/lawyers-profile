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
      alert("Permintaan konsultasi berhasil dikirim. Kami akan segera menghubungi Anda.");
      (event.target as HTMLFormElement).reset();
    }, 1500);
  }
</script>

<section id="contact" class="py-32 bg-navy-950 text-slate-100 relative overflow-hidden border-t border-navy-800">
  <!-- Edgy Geometric Background Element -->
  <div class="absolute inset-0 z-0 opacity-20">
    <div class="absolute top-0 right-0 w-[800px] h-[800px] border-[40px] border-gold-500/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-0 left-0 w-full h-[1px] bg-gold-500/20 translate-y-[-100px] -skew-y-3"></div>
  </div>

  <div class="container relative z-10 mx-auto px-4">
    <div class="max-w-6xl mx-auto bg-transparent border-t-2 border-l border-r border-navy-800 flex flex-col md:flex-row relative">
      <!-- Accent block -->
      <div class="absolute top-0 left-0 w-24 h-2 bg-gold-500 -translate-y-[2px]"></div>
      
      <!-- Contact Info Panel -->
      <div class="w-full md:w-5/12 bg-navy-950 p-10 lg:p-16 flex flex-col justify-between border-b md:border-b-0 md:border-r border-navy-800">
        <div>
          <h3 class="text-4xl lg:text-5xl font-serif font-black text-white mb-6 uppercase tracking-tighter">MINTA<br/><span class="text-slate-500">KONSULTASI.</span></h3>
          <p class="text-slate-400 mb-12 font-light text-base border-l border-gold-500 pl-4">Menghubungkan Anda dengan solusi hukum strategis secara instan.</p>
          
          <div class="space-y-8 mt-auto">
            <div class="border-t border-navy-800 pt-6">
              <h4 class="text-white font-bold mb-2 tracking-[0.2em] uppercase text-xs">Jam Operasional</h4>
              <p class="text-slate-400 font-light text-sm">Senin - Jumat: 08:00 - 18:00<br/>Sabtu - Minggu: Dengan Janji Temu</p>
            </div>
            
            <div class="border-t border-navy-800 pt-6">
              <h4 class="text-gold-500 font-bold mb-2 tracking-[0.2em] uppercase text-xs">Dukungan Darurat 24/7</h4>
              <p class="text-slate-400 font-light text-sm">Prioritas utama untuk litigasi korporasi mendesak.</p>
            </div>
          </div>
        </div>
        
        <div class="mt-16 flex items-center gap-3">
          <div class="w-10 h-10 border border-gold-500 flex items-center justify-center">
            <Scale size={20} class="text-gold-500" />
          </div>
          <span class="font-serif font-black text-2xl tracking-tighter uppercase text-white">LEX<span class="text-gold-500">&</span>CO</span>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="w-full md:w-7/12 p-10 lg:p-16 bg-navy-900 border-b border-navy-800">
        <form onsubmit={handleSubmit} class="space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="space-y-3">
              <Label class="text-slate-400 font-bold tracking-[0.1em] uppercase text-xs" for="first-name">Nama Depan</Label>
              <Input id="first-name" class="bg-navy-950 border-0 border-b border-navy-800 text-white focus:border-gold-500 focus:ring-0 h-12 rounded-none px-0" required />
            </div>
            <div class="space-y-3">
              <Label class="text-slate-400 font-bold tracking-[0.1em] uppercase text-xs" for="last-name">Nama Belakang</Label>
              <Input id="last-name" class="bg-navy-950 border-0 border-b border-navy-800 text-white focus:border-gold-500 focus:ring-0 h-12 rounded-none px-0" required />
            </div>
          </div>
          
          <div class="space-y-3">
            <Label class="text-slate-400 font-bold tracking-[0.1em] uppercase text-xs" for="email">Alamat Email</Label>
            <Input type="email" id="email" class="bg-navy-950 border-0 border-b border-navy-800 text-white focus:border-gold-500 focus:ring-0 h-12 rounded-none px-0" required />
          </div>
          
          <div class="space-y-3">
            <Label class="text-slate-400 font-bold tracking-[0.1em] uppercase text-xs" for="phone">Nomor Telepon</Label>
            <Input type="tel" id="phone" class="bg-navy-950 border-0 border-b border-navy-800 text-white focus:border-gold-500 focus:ring-0 h-12 rounded-none px-0" />
          </div>
          
          <div class="space-y-3">
            <Label class="text-slate-400 font-bold tracking-[0.1em] uppercase text-xs" for="message">Bagaimana kami dapat membantu Anda?</Label>
            <Textarea id="message" rows={4} class="bg-navy-950 border-0 border-b border-navy-800 text-white focus:border-gold-500 focus:ring-0 resize-none rounded-none px-0 mt-2" placeholder="Jelaskan secara singkat masalah hukum Anda..." required />
          </div>
          
          <Button type="submit" disabled={isLoading} class="w-full bg-gold-500 text-navy-950 hover:bg-white h-16 text-sm tracking-widest uppercase font-black transition-all rounded-none shadow-none mt-8 border border-transparent hover:border-navy-950">
            {isLoading ? 'MENGIRIM PERMINTAAN...' : 'KIRIM PESAN'}
          </Button>
          <p class="text-xs text-slate-500 text-center mt-6 font-light leading-relaxed">
            Sanggahan: Penggunaan internet atau formulir ini untuk komunikasi dengan firma hukum tidak membentuk hubungan pengacara-klien.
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
