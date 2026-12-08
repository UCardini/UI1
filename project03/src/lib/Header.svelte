<script>
  import { nav } from '../data.js'
  let { page } = $props()
</script>

<div class="crisis">
  <div class="wrap row">
    <span><b>Need help right now? Call or text 988</b> (crisis) | <b>Dial 211</b> (housing, food, bills)</span>
    <b>Emergency? Call 911</b>
  </div>
</div>

<header>
  <div class="wrap row">
    <a class="logo" href="#/">First Week Out</a>
    <nav>
      {#each nav as item}
        <a href="#/{item.id}" class:active={item.id === page}>{item.label}</a>
      {/each}
    </nav>
  </div>
</header>

<style>
  .crisis { background: var(--ink); color: var(--paper); font-size: var(--sm); padding: 10px 0; }

  header { padding: 20px 0; border-bottom: 2px solid var(--ink); }
  .logo { font-size: var(--md); font-weight: 700; }
  nav { display: flex; align-items: center; gap: 32px; }
  .active { color: var(--green); font-weight: 700; border-bottom: 3px solid var(--green); padding-bottom: 4px; }
</style>
