/* nav.js — injects shared nav */
document.body.insertAdjacentHTML('afterbegin', `
<div class="bg-grid"></div>
<div class="bg-glow bg-glow-1"></div>
<div class="bg-glow bg-glow-2"></div>
<nav>
  <a href="../index.html" class="nav-logo">SA<span class="dot">.</span></a>
  <ul class="nav-links" id="navLinks">
    <li><a href="../index.html">Accueil</a></li>
    <li><a href="parcours.html">Parcours</a></li>
    <li><a href="entreprise.html">Entreprise</a></li>
    <li><a href="projets.html">Projets</a></li>
    <li><a href="bts-sio.html">BTS SIO</a></li>
    <li><a href="veille.html">Veille</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
  <div class="nav-cta"><a href="contact.html">Me contacter</a></div>
  <button class="burger" id="burger" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>
`);
