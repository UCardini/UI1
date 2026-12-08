<script>
  import Hero from '../lib/Hero.svelte'
  import Toc from '../lib/Toc.svelte'
  import Article from '../lib/Article.svelte'
  import HotlineBox from '../lib/HotlineBox.svelte'
  import Tracker from '../lib/Tracker.svelte'
  import Wires from '../lib/Wires.svelte'
</script>

<Hero />
<div class="body">
  <Toc />
  <Article />
  <div class="side">
    <HotlineBox />
    <Tracker />
  </div>
</div>
<Wires />

<style>
  .body {
    display: grid;
    grid-template-columns: 244px 516px 280px;
    gap: 40px;
    padding: 40px 0 80px;
    align-items: start;
  }
  .side { position: sticky; top: 20px; display: flex; flex-direction: column; gap: 14px; }
</style>
