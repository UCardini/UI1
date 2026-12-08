<script>
  // The guide: every section from src/content/*.md, then the "Your list" box.
  import { sections } from '../data.js'
  import { clear, total, doneCount } from './progress.svelte.js'
</script>

<article>
  {#each sections as s}
    <section id={s.id}>
      <h2>{s.title}</h2>
      <div class="md">{@html s.html}</div>
    </section>
  {/each}

  <section id="your-list" class="box list">
    <h2>Your list</h2>
    <p class="lead">You’ve checked <b>{doneCount()} of {total}</b>. Print your list to take with you. It shows what you still need and where to get it.</p>
    <a class="btn dark" href="#/print">Printable list</a>
    <button class="btn" onclick={() => confirm('Uncheck everything?') && clear()}>Start over</button>
  </section>
</article>

<style>
  section { margin-bottom: 60px; }
  .list { padding: 24px; }
</style>
