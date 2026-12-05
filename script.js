const WHATSAPP_NUMBER = "919370280633";

// 1. "Know more" expand / collapse
document.querySelectorAll("button.more").forEach(btn => {
  btn.addEventListener("click", () => {
    const panel = btn.parentElement.querySelector(".panel");
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Show less" : "Know more";
  });
});

// 2. YouTube videos: paste video IDs here (the part after v= in the link)
const videoIds = [
  "0rURR2ldr0o",
  // "def456UVW",
];

const grid = document.getElementById("videoGrid");
if (videoIds.length === 0) {
  grid.innerHTML = "<p>New lessons are on our YouTube channel. Tap Subscribe below to watch.</p>";
} else {
  videoIds.forEach(id => {
    const box = document.createElement("div");
    box.className = "video";
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}"
      title="EduQuest maths lesson" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    grid.appendChild(box);
  });
}

// 3. Testimonials: add real ones here when you receive them
const testimonials = [
  {
    text: "After 12th, I was unsure what career stream to enter. Following an aptitude test and personal career counselling, I am now confidently studying Data Analytics and have a 5 year career path in place.",
    name: "Riya Unadkat",
    role: "Career Counselling Client, Nagpur"
  },
  {
    text: "My financial counsellor helped me to calculate all my expenditure for studying in another country such as accommodation and insurance. We analysed various finance routes including loans and scholarships and devised a scheme that our family were happy with.",
    name: "Karan Shah",
    role: "Finance Counselling Client, Nagpur"
  },
  {
    text: "Throughout the application process – from university shortlisting, to refining my SOP and visa interview practice – the team were extremely helpful. I was successfully accepted onto my preferred Canadian university.",
    name: "Ananya Iyer",
    role: "Abroad Education Client, Nagpur"
  },
  {
    text: "As a parent I was concerned about both the financial and application aspects of my child’s education. The team were open, understanding and highly structured. Our son has now successfully established himself in another country and we always felt well informed throughout.",
    name: "Sunita Verma",
    role: "Parent of Abroad Education Client, Mumbai"
  }
];

const tGrid = document.getElementById("testimonialGrid");
if (testimonials.length === 0) {
  document.getElementById("testimonials").style.display = "none";
  document.getElementById("navTestimonials").style.display = "none";
} else {
  testimonials.forEach(t => {
    const card = document.createElement("div");
    card.className = "card";
    const quote = document.createElement("p");
    quote.textContent = "“" + t.text + "”";
    const who = document.createElement("strong");
    who.textContent = "— " + t.name;
    const role = document.createElement("small");
    role.textContent = t.role;
    card.append(quote, who, role);
    tGrid.appendChild(card);
  });
}

// 4. Inquiry form: opens WhatsApp with the details filled in
document.getElementById("inquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const msg = document.getElementById("msg").value.trim();
  const text = `Hi EduQuest, I am ${name} (${phone}). I am interested in ${service}.` + (msg ? ` ${msg}` : "");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
});

// 5. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

/* ===== Logo shrinks to top-left on scroll ===== */
const logoWrap = document.getElementById("logoWrap");
function placeLogo() {
  const vw = innerWidth, vh = innerHeight;
  const p = Math.min(scrollY / (vh * 0.55), 1);
  const e = p * p * (3 - 2 * p);                       // smooth ease
  const w0 = Math.min(340, vw * 0.7), w1 = vw < 720 ? 92 : 120;
  const w = w0 + (w1 - w0) * e;
  const left = (vw - w0) / 2 + ((vw * 0.04) - (vw - w0) / 2) * e;
  const top = vh * 0.1 + (12 - vh * 0.1) * e;
  logoWrap.style.width = w + "px";
  logoWrap.style.left = left + "px";
  logoWrap.style.top = top + "px";
  logoWrap.classList.toggle("docked", e > 0.95);
}
addEventListener("scroll", placeLogo, { passive: true });
addEventListener("resize", placeLogo);
placeLogo();

/* ===== Three-line menu ===== */
const menuBtn = document.getElementById("menuBtn"), menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ===== Reveal on scroll ===== */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { const t = en.target; t.classList.add("in"); io.unobserve(t); setTimeout(() => t.style.transitionDelay = "0s", 1200); }
}), { threshold: 0.15 });
document.querySelectorAll("section h2, section > p, .card, .video-grid, .contact-wrap, section > .btn").forEach((el, i) => {
  el.classList.add("reveal"); el.style.transitionDelay = (i % 4) * 0.08 + "s"; io.observe(el);
});

/* ===== High-animation extras ===== */
const prog = document.getElementById("progress");
const orbs = document.querySelectorAll(".orb");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (scrollY / max * 100) + "%";
  orbs.forEach((o, i) => o.style.marginTop = (scrollY * (i ? -0.15 : 0.2)) + "px");
}, { passive: true });

const h1 = document.querySelector(".hero h1");
h1.innerHTML = h1.textContent.split(" ").map((w, i) => `<span class="w" style="animation-delay:${0.5 + i * 0.09}s">${w}</span>`).join(" ");
const cue = document.createElement("span");
cue.className = "scroll-cue"; cue.textContent = "Scroll ↓";
document.querySelector(".hero").appendChild(cue);

if (matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transition = "none";
      card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transition = "transform .4s ease"; card.style.transform = ""; });
  });
}