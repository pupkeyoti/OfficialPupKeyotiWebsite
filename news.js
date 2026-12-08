window.PUP_KEYOTI_NEWS = [
  {date:"Dec 8, 2026",category:"KPUPBETA",headline:"Polygon Amoy wallet-beta setup is available",summary:"A MetaMask wallet version of the joke bot is being prepared on Polygon Amoy. Owner deployment and verification must finish before token claims or payments open. The practice bot remains available, and test coins have no financial value.",link:"https://kpupbeta-den-dashboard.dgd-studios-8699.chatgpt.site/#wallet-jokes",linkText:"Check wallet-beta status"},
  {date:"Dec 8, 2026",category:"KPUPBETA",headline:"Meet the Den Joke Bot",summary:"Laugh and learn with crypto, Fortnite and VRChat jokes. Spend 1 practice KPUPBETA credit per new joke, with 5 free starter credits and free practice refills. Browser-only credits have no financial value and do not use wallet tokens.",link:"https://kpupbeta-den-dashboard.dgd-studios-8699.chatgpt.site/#jokes",linkText:"Try the joke bot"},
  {
    date: "Dec 7, 2026",
    category: "KPUPBETA",
    headline: "Explore the KPUPBETA public dashboard",
    summary: "The Den’s local token prototype now has a public learning dashboard with a published treasury snapshot, beta stages and reward examples. Shared remote testing and real-token rewards are not open yet.",
    link: "https://kpupbeta-den-dashboard.dgd-studios-8699.chatgpt.site/",
    linkText: "Explore the dashboard"
  },
  {
    date: "Dec 7, 2026",
    category: "Milestone",
    headline: "Pup Keyoti reaches listeners in 68+ countries worldwide",
    summary: "Pup Keyoti's music reaches listeners in 68+ countries worldwide. Thank you to The Pack for being part of The Den around the world.",
    link: "https://www.pupkeyoti.com/#top",
    linkText: "Official site"
  },
  {
    date: "Sep 21, 2026",
    category: "Audition",
    headline: "Skunk Radio Live audition continues",
    summary: "Supporters can listen, share, and follow Pup Keyoti's current Skunk Radio Live audition run.",
    link: "https://auditions.skunkradiolive.com/p/pls.html?artist=Pup%20Keyoti",
    linkText: "Support the audition"
  },
  {
    date: "Sep 21, 2026",
    category: "Music",
    headline: "Album #5 and Halloween tracks are coming",
    summary: "The next era of Pup Keyoti is already taking shape, with new music and seasonal Halloween material in development.",
    link: "https://bio.site/PupKeyoti",
    linkText: "Follow updates"
  }
];

// Add Pursision to the Den Artists roster.
(() => {
  const artistsSection = document.getElementById("artists");
  const artistGrid = artistsSection?.querySelector(".artist-grid");
  if (!artistGrid || artistGrid.querySelector('[data-den-artist="pursision"]')) return;

  const heading = artistsSection.querySelector(".section-heading h2");
  if (heading) heading.textContent = "Five artists. One creative ecosystem.";

  const intro = artistsSection.querySelector(".section-heading p:last-child");
  if (intro) intro.textContent = "Pup Keyoti, Rainbow Squittles, DJFox301, Luna Moonstone, and Pursision — available across major music platforms worldwide.";

  const card = document.createElement("a");
  card.className = "artist-link";
  card.dataset.denArtist = "pursision";
  card.href = "https://open.spotify.com/artist/2fsWyvNJiHrhIGwp2LbkbH?si=HkhkaNjdSLSFfI4nw1WhkA";
  card.target = "_blank";
  card.rel = "noreferrer";
  card.setAttribute("aria-label", "Listen to Pursision on Spotify");
  card.innerHTML = `
    <article class="artist-card">
      <div class="pursision-art" role="img" aria-label="Pursision — On the Radar coming soon"></div>
      <div class="card-body"><span>DEN ARTIST</span><h3>Pursision</h3><p>Independent artist in The Den ecosystem.</p><strong class="artist-cta">Listen / Follow ↗</strong></div>
    </article>`;
  artistGrid.appendChild(card);

  const style = document.createElement("style");
  style.textContent = `.pursision-art{width:100%;aspect-ratio:1/1;display:grid;place-items:center;text-align:center;background:radial-gradient(circle at 50% 40%,rgba(255,25,25,.35),transparent 24%),repeating-radial-gradient(circle at 50% 50%,rgba(255,20,20,.25) 0 2px,transparent 3px 46px),linear-gradient(145deg,#090909,#180405 60%,#050505);border-bottom:1px solid rgba(255,255,255,.08)}.pursision-art::before{content:'PURSISION\\A ON THE RADAR\\A COMING SOON';white-space:pre;line-height:1.55;font-weight:950;letter-spacing:.12em;color:#fff;text-shadow:0 0 20px rgba(255,0,0,.8)}`;
  document.head.appendChild(style);
})();