<script lang="ts">
  import Hero from "$lib/components/Hero.svelte";
  import About from "$lib/components/About.svelte";
  import PracticeAreas from "$lib/components/PracticeAreas.svelte";
  import Team from "$lib/components/Team.svelte";
  import Contact from "$lib/components/Contact.svelte";
</script>

<svelte:head>
  <title>Lex&Co | Professional Law Firm</title>
  <meta name="description" content="Lex&Co provides expert legal representation in Corporate Law, Litigation, Family Law, Real Estate, Estate Planning, and Criminal Defense." />
</svelte:head>

<div class="scroll-smooth">
  <Hero />
  <About />
  <PracticeAreas />
  <Team />
  <Contact />
</div>

<style>
  /* Enable smooth scrolling for hash links */
  :global(html) {
    scroll-behavior: smooth;
  }
</style>
