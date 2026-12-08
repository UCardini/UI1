<script>
  import { nav } from '../data.js'
</script>

<footer>
  <div class="wrap">
    <div class="row top">
      <b class="logo">First Week Out</b>
      <span class="faded">
        <b>911</b> Emergency | <b>988</b> Crisis (call or text) | <b>211</b> Local help
      </span>
      <nav>
        {#each nav as item}<a href="#/{item.id}">{item.label}</a>{/each}
        <a href="#/resources">Resources</a>
      </nav>
    </div>
    <p class="note">This website was made for a class project. It is not a government, legal, or medical service.</p>
  </div>
</footer>

<style>
  footer { background: var(--ink); color: var(--paper); padding: 50px 0 20px; font-size: var(--sm); }
  .top { padding-bottom: 24px; border-bottom: 1px solid rgba(251, 250, 246, 0.14); }
  .logo { font-size: var(--base); }
  nav { display: flex; gap: 28px; }
  .faded { opacity: 0.75; }
  .note { text-align: center; opacity: 0.6; padding-top: 22px; }
</style>
