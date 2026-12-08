<script>
  import { toc, slug } from '../data.js'
  import { view } from './view.svelte.js'

  // The current section is the last one whose top has scrolled above the middle of the screen.
  function update() {
    const line = innerHeight / 2
    let current = slug(toc[0])
    for (const item of toc) {
      const el = document.getElementById(slug(item))
      if (el && el.getBoundingClientRect().top < line) current = el.id
    }
    if (view.section !== current) view.section = current
  }

  $effect(() => {
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  })
</script>

<aside>
  <p class="label muted">Table of contents</p>
  {#each toc as item}
    <a href="#{slug(item)}" class:active={slug(item) === view.section}>{item}</a>
  {/each}
</aside>

<style>
  aside { display: flex; flex-direction: column; position: sticky; top: 40px; }
  .label { margin-bottom: 8px; }
  a { padding: 7px 10px; white-space: nowrap; }
  .active {
    background: var(--sage);
    color: var(--green);
    font-weight: 700;
    border-left: 3px solid var(--green);
    padding-left: 7px;
  }
</style>
