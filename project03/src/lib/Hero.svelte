<script>
  import hero from '../assets/hero.jpg'
</script>

<section>
  <div class="text">
    <h1>Coming home:<br />your first weeks<br />after prison or jail</h1>
    <p class="muted sub">What to do first, and where to get real help.</p>
    <div class="start">
      <h3>Not sure where to start?</h3>
      <p>Read the steps below, or call 211 to talk to someone near you.</p>
    </div>
  </div>
  <div class="photo"><img src={hero} alt="Man opening a prison door, a sign of freedom" /></div>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: 540px 560px;
    gap: 20px;
    padding: 34px 0 50px;
    border-bottom: 2px solid var(--ink);
  }
  .sub { font-size: var(--md); margin: 12px 0 32px; }
  /* the text sets the height; the photo fills it, so tops and bottoms line up */
  .text { display: flex; flex-direction: column; }
  .start { margin-top: auto; background: var(--sage); padding: 22px 26px; }
  .start h3 { font-size: var(--md); }
  .start p { margin-top: 6px; }
  .photo { position: relative; }
  .photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .photo::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(transparent 60%, rgba(43, 45, 42, 0.3));
  }
</style>
