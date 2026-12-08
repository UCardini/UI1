<script>
  // One wire from the heading of the section you're reading to its item in the checklist.
  // Redrawn when you scroll, resize, or move to another section. No animation.
  import { view } from './view.svelte.js'

  let path = $state('')
  let ends = $state([])

  function draw() {
    const heading = document.querySelector(`#${view.section} h2`)
    const row = document.querySelector(`[data-track="${view.section}"]`)
    if (!heading || !row) return (path = '')

    const h = heading.getBoundingClientRect()
    const r = row.getBoundingClientRect()
    const a = { x: heading.closest('article').getBoundingClientRect().right, y: h.top + h.height / 2 }
    const b = { x: row.closest('.tracker').getBoundingClientRect().left, y: r.top + r.height / 2 }

    // out from the heading, down the gap, into the checklist
    const x = (a.x + b.x) / 2
    path = `M${a.x},${a.y} H${x} V${b.y} H${b.x}`
    ends = [a, b]
  }

  $effect(() => {
    view.section // redraw when the section changes
    draw()
  })

  $effect(() => {
    addEventListener('scroll', draw, { passive: true })
    addEventListener('resize', draw)
    return () => {
      removeEventListener('scroll', draw)
      removeEventListener('resize', draw)
    }
  })
</script>

<svg class="wires" aria-hidden="true">
  {#if path}
    <path d={path} />
    {#each ends as p}<circle cx={p.x} cy={p.y} r="5.5" />{/each}
  {/if}
</svg>

<style>
  .wires { position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 5; }
  path { fill: none; stroke: var(--green); stroke-width: 4; stroke-linejoin: round; }
  circle { fill: var(--green); }
</style>
