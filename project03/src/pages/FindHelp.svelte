<script>
  import { helpCategories } from '../data.js'

  let keyword = $state('')
  let zip = $state('')
  const valid = $derived(/^\d{5}$/.test(zip))

  // Same addresses findhelp.org uses.
  const categoryUrl = (c) => `https://www.findhelp.org/${c.toLowerCase()}/all?postal=${zip}`
  const keywordUrl = () =>
    `https://www.findhelp.org/search/text?term=${encodeURIComponent(keyword.trim())}&postal=${zip}`

  function search(e) {
    e.preventDefault()
    if (!valid) return
    const match = helpCategories.find((c) => c.toLowerCase() === keyword.trim().toLowerCase())
    window.open(match ? categoryUrl(match) : keywordUrl(), '_blank')
  }
</script>

<div class="page">
  <h1>Find help near you</h1>
  <p class="lead muted">Search free or low-cost programs near you.</p>

  <form class="row" onsubmit={search}>
    <label>
      <span class="label muted">What help do you need?</span>
      <input placeholder="Enter a keyword, like “shelter”" bind:value={keyword} />
    </label>
    <label class="where">
      <span class="label muted">Where</span>
      <input inputmode="numeric" maxlength="5" placeholder="ZIP code" bind:value={zip} />
    </label>
    <button class="btn dark" disabled={!valid}>Search</button>
  </form>

  <div class="cats">
    {#each helpCategories as c}
      <button class="btn" class:picked={keyword === c} onclick={() => (keyword = c)}>{c}</button>
    {/each}
  </div>

  <p class="muted small note">Results open on findhelp.org, a free national directory.</p>
</div>

<style>
  form { gap: 10px; align-items: end; margin-bottom: 24px; }
  label { flex: 1; display: flex; flex-direction: column; gap: 4px; }
  .where { flex: 0 0 140px; }
  input { font: inherit; padding: 6px 12px; border: 1px solid var(--ink); }
  button:disabled { opacity: 0.4; cursor: default; }

  .cats { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
  .cats .btn { text-align: center; border-color: var(--green); color: var(--green); border-radius: 4px; }
  .cats .btn:hover, .cats .picked { background: var(--sage); }

  .small { font-size: var(--sm); margin-top: 8px; }
  .note { margin-top: 32px; }
</style>
