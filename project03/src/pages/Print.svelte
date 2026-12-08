<script>
  // Printable checklist. Opens the print dialog by itself; Ctrl+P / Cmd+P also works.
  import { checklist } from '../data.js'
  import { done, total, doneCount } from '../lib/progress.svelte.js'

  const todo = checklist.filter((c) => !done[c.title])
  const finished = checklist.filter((c) => done[c.title])
  const today = new Date().toLocaleDateString()

  $effect(() => {
    const t = setTimeout(() => print(), 300)
    return () => clearTimeout(t)
  })
</script>

<div class="page">
  <div class="row no-print bar">
    <a class="btn" href="#/">← Back</a>
    <button class="btn dark" onclick={() => print()}>Print</button>
  </div>

  <h1>My checklist</h1>
  <p class="muted">First Week Out | {today} | {doneCount()} of {total} done</p>

  <h2>To do</h2>
  {#each todo as c}
    <div class="item">
      <p>☐ <b>{c.check}</b></p>
      <p class="options">Options: {c.options.join(' | ')}</p>
    </div>
  {:else}
    <p>Nothing left. Well done.</p>
  {/each}

  <h2>Done</h2>
  {#each finished as c}
    <p>☑ {c.check}</p>
  {:else}
    <p>Nothing checked yet.</p>
  {/each}

  <p class="help">Need help? Call or text <b>988</b> (crisis) | Dial <b>211</b> (housing, food, bills) | Emergency: <b>911</b></p>
</div>

<style>
  .bar { margin-bottom: 24px; }
  h1 { font-size: var(--lg); }
  h2 { font-size: var(--md); margin: 24px 0 8px; border-bottom: 2px solid var(--ink); padding-bottom: 4px; }
  .item { margin-bottom: 10px; break-inside: avoid; }
  .options { padding-left: 20px; font-size: var(--sm); }
  .help { margin-top: 32px; font-size: var(--sm); }
</style>
