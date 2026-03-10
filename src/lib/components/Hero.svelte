<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { ArrowRight } from 'lucide-svelte';
</script>

<section
	id="hero"
	class="relative flex min-h-[90vh] items-center overflow-hidden bg-navy-950 py-32 text-white md:py-48"
>
	<!-- Background Image with Overlay -->
	<div class="absolute inset-0 z-0">
		<img
			src="/hero-bg.png?v=2"
			alt="Lex&Co Law Firm Office"
			class="h-full w-full object-cover object-center"
		/>
		<div
			class="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-950/80 to-navy-900/40"
		></div>
	</div>

	<div class="relative z-10 container mx-auto px-4 text-center md:text-left">
		<div class="max-w-3xl space-y-8">
			<div
				class="mb-2 inline-flex animate-in items-center border border-gold-500/50 bg-navy-950/80 px-4 py-2 text-sm text-gold-400 backdrop-blur-md duration-700 fade-in slide-in-from-bottom-4"
			>
				<span class="mr-3 flex h-2 w-2 bg-gold-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
				<span class="text-[10px] font-bold tracking-[0.2em] uppercase"
					>Keunggulan dalam Representasi Hukum</span
				>
			</div>

			<h1
				class="animate-in font-serif text-5xl leading-none font-black tracking-tighter text-white uppercase delay-150 duration-700 fill-mode-both fade-in slide-in-from-bottom-6 md:text-7xl lg:text-[7.5rem]"
			>
				PERTAHANKAN<br />
				<span class="mt-2 block text-gold-500">HAK <span class="text-white">ANDA</span> </span>
			</h1>

			<p
				class="max-w-2xl animate-in border-l-2 border-gold-500 pl-6 text-xl leading-relaxed font-light text-slate-400 delay-300 duration-700 fill-mode-both fade-in slide-in-from-bottom-6 md:text-2xl"
			>
				Menyediakan nasihat strategis dan perlindungan agresif untuk masalah hukum yang kompleks.
				Advokasi berorientasi hasil yang dapat Anda percaya di ekosistem bisnis modern.
			</p>

			<div
				class="flex animate-in flex-col gap-0 pt-8 delay-500 duration-700 fill-mode-both fade-in slide-in-from-bottom-8 sm:flex-row sm:gap-4"
			>
				<Button
					href="#contact"
					size="lg"
					class="h-16 rounded-none bg-gold-500 px-10 text-sm font-bold tracking-widest text-navy-950 uppercase shadow-none transition-all hover:bg-gold-600 hover:text-white"
				>
					Minta Konsultasi
					<ArrowRight class="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
				</Button>
				<Button
					href="#practice-areas"
					variant="outline"
					size="lg"
					class="mt-4 h-16 rounded-none border-white/20 bg-transparent px-10 text-sm font-bold tracking-widest text-white uppercase backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-950 sm:mt-0"
				>
					Jelajahi Layanan
				</Button>
			</div>
		</div>
	</div>
</section>

<style>
	/* Premium typography mapped from layout.css */
	.font-serif {
		font-family: var(--font-serif);
	}
</style>
