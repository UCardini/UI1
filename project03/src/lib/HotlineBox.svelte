<script>
  import { hotlines } from '../data.js'
</script>

<aside class="box">
  <p class="label green">Talk to a real person</p>
  <h3>Free and confidential</h3>

  <div class="lines">
    {#each hotlines as h}
      <div class="line">
        <div>
          <strong>{h.number}</strong>
          <p class="muted">{h.text}</p>
        </div>
      </div>
    {/each}
  </div>

  <a class="all green" href="#/hotlines"><b>See all hotlines</b></a>
</aside>

<style>
  aside { padding: 24px; }
  h3 { font-size: var(--md); margin: 6px 0 16px; }

  .lines { border-bottom: 1px solid var(--line); }
  .line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 0;
    border-top: 1px solid var(--line);
  }
  strong { font-size: var(--md); }
  p { font-size: var(--sm); }

  .all { display: block; margin-top: 18px; }
</style>
