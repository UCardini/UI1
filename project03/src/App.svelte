<script>
  import Header from './lib/Header.svelte'
  import Footer from './lib/Footer.svelte'
  import Guide from './pages/Guide.svelte'
  import Hotlines from './pages/Hotlines.svelte'
  import FindHelp from './pages/FindHelp.svelte'
  import Print from './pages/Print.svelte'
  import Resources from './pages/Resources.svelte'

  const pages = { '': Guide, hotlines: Hotlines, 'find-help': FindHelp, print: Print, resources: Resources }

  // "#/hotlines" opens a page. A plain "#section" is a link inside the guide.
  let hash = $state(location.hash)
  const page = $derived(hash.startsWith('#/') ? hash.slice(2) : '')
  const Page = $derived(pages[page] ?? Guide)

  // Start each new page at the top.
  $effect(() => {
    page
    scrollTo({ top: 0, behavior: 'instant' })
  })
</script>

<svelte:window onhashchange={() => (hash = location.hash)} />

<Header {page} />
<main class="wrap">
  <Page />
</main>
<Footer />
