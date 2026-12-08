<script>
  // Shows src/resources.md. Edit that file to change this page.
  import raw from '../resources.md?raw'
  import { markdown } from '../lib/content.js'

  const html = markdown(raw).replace(/<a href="http/g, '<a target="_blank" href="http')
</script>

<div class="page md">{@html html}</div>

<style>
  .page :global(h1) { margin-bottom: 8px; }
  .page :global(h2) { font-size: var(--md); margin: 32px 0 8px; }
  .page :global(ul) { list-style: none; padding: 0; }
  .page :global(li) { padding: 6px 0; }
</style>
