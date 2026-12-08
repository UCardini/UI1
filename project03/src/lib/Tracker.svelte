<script>
  // The checklist. The wire (Wires.svelte) links the section you're reading to its item here.
  import { checklist, slug } from '../data.js'
  import { done, save } from './progress.svelte.js'
  import { view } from './view.svelte.js'
</script>

<div class="box tracker">
  <p class="label green">Your checklist</p>
  {#each checklist as c}
    <label data-track={slug(c.title)} class:on={slug(c.title) === view.section} class:checked={done[c.title]}>
      <input type="checkbox" bind:checked={done[c.title]} onchange={save} />
      {c.check}
    </label>
  {/each}
</div>

<style>
  .tracker { padding: 16px 22px; }
  .label { margin-bottom: 6px; }
  label { display: flex; gap: 10px; align-items: center; padding: 4px 0; font-size: var(--sm); cursor: pointer; }
  input { flex: none; margin: 0; accent-color: var(--green); }
  .on { font-weight: 700; }
  .checked { color: var(--muted); }
</style>
