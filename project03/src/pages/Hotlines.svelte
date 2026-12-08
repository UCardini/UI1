<script>
  import { allHotlines } from '../data.js'
</script>

<div class="page">
  <h1>Hotlines</h1>
  <p class="lead muted">Free and confidential.</p>

  <div class="box">
    {#each allHotlines as h}
      <div class="row line">
        <span>{h.name}</span>
        <b class="green">{h.number}</b>
      </div>
    {/each}
  </div>
</div>

<style>
  .line { padding: 16px 20px; border-bottom: 1px solid var(--line); }
  .line:last-child { border-bottom: none; }
  b { font-size: var(--md); }
</style>
