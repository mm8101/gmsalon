/* =====================================================================
   Gentle Man's Beauty Parlour – script.js
   ---------------------------------------------------------------------
   EDIT THE CONFIG BELOW to change phone, mail, address, hours, links.
   ===================================================================== */
const CONFIG = {
  phone: "8101979453",                 // tap → opens dial pad
  email: "mahadevmana2004@gmail.com",  // tap → opens mail app

  // ✏️ ADDRESS (shown in the "Find us here" card)
  address: {
    en: "Bankajheta, Bara Teghari, Anandapur, Paschim Medinipur, 721122",
    bn: "বাঁকাঝোটা, বড় তেঘরী, আনন্দপুর, পশ্চিম মেদিনীপুর, 721122"
  },

  // ✏️ DIRECTIONS – the "Get Directions" button opens this Google Maps link
  directionsLink: "https://maps.app.goo.gl/9RjqsinrJ8pFpbxx9",

  // ✏️ OPENING HOURS
  hours: { en: "Every day · 8:00 AM – 9:00 PM", bn: "প্রতিদিন · সকাল ৮:০০ – রাত ৯:০০" },

  // ✏️ Your portfolio link (footer "Dipon" text)
  portfolio: "https://dipondeportfolio.vercel.app"
};

/* ---------------- translations ---------------- */
const I18N = {
  en: {
    nav_home:"Home", nav_about:"About", nav_services:"Services", nav_gallery:"Gallery", nav_contact:"Contact",
    hero_eyebrow:"Salon & Beauty Parlour", hero_tag:"Style your hair. Define your personality.",
    btn_call:"Call Now", btn_services:"Our Services", btn_mail:"Send Email", btn_dir:"Get Directions",
    badge1:"Premium Service", badge2:"Hygienic Environment", badge3:"Customer Satisfaction",
    owner_label:"Proprietor", owner_name:"Mahadev Mana",
    about_eyebrow:"About Us", about_title:"Where every gentleman walks out sharper",
    about_p1:"Gentle Man's Beauty Parlour is a modern salon in Bankajheta, built around clean work, comfortable chairs and a calm, hygienic space.",
    about_p2:"From a crisp fade and a neat beard to hair colour and spa care, every job is done with skill and care. Ladies' services are available too.",
    tick1:"All kinds of work done with expert skill", tick2:"Clean tools, fresh towels, tidy space", tick3:"Comfortable, modern interior",
    svc_eyebrow:"What We Do", svc_title:"Our Services",
    s1:"Hair Cut & Styling", s1d:"Fades, classic cuts and modern styles.",
    s2:"Beard Trim & Set", s2d:"Clean lines, shaping and a sharp finish.",
    s3:"Hair Colour", s3d:"Rich, even colour that lasts.",
    s4:"Hair Highlight", s4d:"Streaks and tones that add depth.",
    s5:"Hair Spa", s5d:"Deep nourishment for strong, shiny hair.",
    s6:"Head Massage", s6d:"Relax, unwind and let the stress go.",
    s7:"Facial & Skin Care", s7d:"Fresh, glowing, healthy-looking skin.",
    s8:"De-tan", s8d:"Removes tan and brings back your glow.",
    gents_tag:"For Gents", gents_title:"Men's Grooming", gents_sub:"Sharp cuts, neat beards and skin care for the modern gentleman.",
    l1d:"Layers, trims and stylish cuts for every hair type.",
    ladies_tag:"For Ladies", ladies_title:"Ladies' Hair Care", ladies_sub:"Soft styling, rich colour and spa care for beautiful hair.",
    gal_eyebrow:"Our Work", gal_title:"Gallery", gal_note:"Tap a photo to view it bigger.",
    w1:"Skilled hands and quality products on every visit.", w2:"Clean tools and a fresh, tidy space, always.", w3:"You leave happy, or we make it right.",
    con_eyebrow:"Visit Us", con_title:"Contact & Location",
    lbl_phone:"Mobile", lbl_mail:"Email", lbl_hours:"Opening Hours",
    loc_title:"Find us here", loc_sub:"Tap below to open the route in Google Maps.",
    cta_title:"Ready for a fresh look?", cta_p:"Walk in or call us today.",
    foot_area:"Men's salon, ladies' hair care & beauty parlour in Bankajheta, Anandapur, Paschim Medinipur (West Midnapore), West Bengal 721122.", foot_sub:"Look Good… Feel Great…", foot_rights:"All rights reserved.", made_by:"Made by",
    dock_call:"Call", dock_mail:"Mail", dock_dir:"Directions",
    page_title:"Gentle Man's Beauty Parlour | Men's Salon in Anandapur, West Medinipur",
    rot:["Hair Cut","Beard Set","Hair Colour","Hair Spa","Facial","Head Massage"]
  },
  bn: {
    nav_home:"হোম", nav_about:"আমাদের কথা", nav_services:"সার্ভিস", nav_gallery:"গ্যালারি", nav_contact:"যোগাযোগ",
    hero_eyebrow:"সেলুন ও বিউটি পার্লার", hero_tag:"চুলের স্টাইল করুন, নিজের ব্যক্তিত্ব ফুটিয়ে তুলুন।",
    btn_call:"এখনই কল করুন", btn_services:"আমাদের সার্ভিস", btn_mail:"মেইল করুন", btn_dir:"পথের নির্দেশ দেখুন",
    badge1:"প্রিমিয়াম সার্ভিস", badge2:"স্বাস্থ্যকর পরিবেশ", badge3:"গ্রাহক সন্তুষ্টি",
    owner_label:"প্রোপ্রাইটর", owner_name:"মহাদেব মানা",
    about_eyebrow:"আমাদের সম্পর্কে", about_title:"এখানে প্রতিটি ভদ্রলোক আরও স্মার্ট হয়ে ফেরেন",
    about_p1:"জেন্টেল ম্যানস বিউটি পার্লার বাঁকাঝোটার একটি আধুনিক সেলুন, যেখানে আছে পরিষ্কার কাজ, আরামদায়ক চেয়ার আর শান্ত, স্বাস্থ্যকর পরিবেশ।",
    about_p2:"নিখুঁত ফেড ও পরিপাটি দাড়ি থেকে শুরু করে হেয়ার কালার ও স্পা – সব কাজ হয় দক্ষতা ও যত্নের সঙ্গে। লেডিস সার্ভিসও আছে।",
    tick1:"সমস্ত রকমের কাজ সুদক্ষতার সাথে করা হয়", tick2:"পরিষ্কার যন্ত্রপাতি, পরিচ্ছন্ন জায়গা", tick3:"আরামদায়ক ও আধুনিক ইন্টেরিয়র",
    svc_eyebrow:"আমরা কী করি", svc_title:"আমাদের সার্ভিস",
    s1:"হেয়ার কাট ও স্টাইলিং", s1d:"ফেড, ক্লাসিক ও আধুনিক সব স্টাইল।",
    s2:"বিয়ার্ড ট্রিম ও সেট", s2d:"পরিষ্কার লাইন, শেপিং ও নিখুঁত ফিনিশ।",
    s3:"হেয়ার কালার", s3d:"গাঢ়, সমান ও টেকসই রং।",
    s4:"হেয়ার হাইলাইট", s4d:"স্ট্রিক ও টোনে চুলে বাড়তি গভীরতা।",
    s5:"হেয়ার স্পা", s5d:"মজবুত ও ঝকঝকে চুলের জন্য গভীর পুষ্টি।",
    s6:"হেড মাসাজ", s6d:"আরাম করুন, চাপ দূর করুন।",
    s7:"ফেসিয়াল ও স্কিন কেয়ার", s7d:"সতেজ, উজ্জ্বল ও সুস্থ ত্বক।",
    s8:"ডিটেন", s8d:"ট্যান তুলে ত্বকের জেল্লা ফিরিয়ে আনে।",
    gents_tag:"পুরুষদের জন্য", gents_title:"জেন্টস গ্রুমিং", gents_sub:"আধুনিক ভদ্রলোকের জন্য নিখুঁত কাট, পরিপাটি দাড়ি ও স্কিন কেয়ার।",
    l1d:"সব ধরনের চুলের জন্য লেয়ার, ট্রিম ও স্টাইলিশ কাট।",
    ladies_tag:"মহিলাদের জন্য", ladies_title:"লেডিস হেয়ার কেয়ার", ladies_sub:"সুন্দর চুলের জন্য নরম স্টাইলিং, গাঢ় রং ও স্পা কেয়ার।",
    gal_eyebrow:"আমাদের কাজ", gal_title:"গ্যালারি", gal_note:"বড় করে দেখতে ছবিতে ট্যাপ করুন।",
    w1:"প্রতিবার দক্ষ হাত ও মানসম্মত প্রোডাক্ট।", w2:"পরিষ্কার যন্ত্রপাতি ও পরিচ্ছন্ন জায়গা, সবসময়।", w3:"আপনি খুশি হয়ে ফিরবেন, এটাই আমাদের লক্ষ্য।",
    con_eyebrow:"দেখা করুন", con_title:"যোগাযোগ ও ঠিকানা",
    lbl_phone:"মোবাইল", lbl_mail:"ইমেইল", lbl_hours:"খোলার সময়",
    loc_title:"আমাদের খুঁজে নিন", loc_sub:"গুগল ম্যাপে রুট দেখতে নিচের বোতামে ট্যাপ করুন।",
    cta_title:"নতুন লুকের জন্য তৈরি?", cta_p:"আজই চলে আসুন বা কল করুন।",
    foot_area:"বাঁকাঝোটা, আনন্দপুর, পশ্চিম মেদিনীপুরে জেন্টস সেলুন, লেডিস হেয়ার কেয়ার ও বিউটি পার্লার, পশ্চিমবঙ্গ 721122।", foot_sub:"লুক গুড… ফিল গ্রেট…", foot_rights:"সর্বস্বত্ব সংরক্ষিত।", made_by:"তৈরি করেছেন",
    dock_call:"কল", dock_mail:"মেইল", dock_dir:"ডিরেকশন",
    page_title:"জেন্টেল ম্যানস বিউটি পার্লার | আনন্দপুর, পশ্চিম মেদিনীপুর",
    rot:["হেয়ার কাট","বিয়ার্ড সেট","হেয়ার কালার","হেয়ার স্পা","ফেসিয়াল","হেড মাসাজ"]
  }
};

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine   = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- contact links (dial pad / mail app / directions) ---------- */
const tel  = "tel:+91" + CONFIG.phone;
const mail = "mailto:" + CONFIG.email;
["heroCall","ctaCall","phoneLink","dockCall"].forEach(id => { const el = document.getElementById(id); if (el) el.href = tel; });
["ctaMail","mailLink","dockMail"].forEach(id => { const el = document.getElementById(id); if (el) el.href = mail; });
["dirBtn","dockDir"].forEach(id => { const el = document.getElementById(id); if (el) el.href = CONFIG.directionsLink; });
$("#phoneText").textContent = CONFIG.phone;
$("#mailText").textContent  = CONFIG.email;

/* ---------- footer branding ---------- */
const dip = $("#diponLink");
dip.href = CONFIG.portfolio;
if (CONFIG.portfolio === "#") dip.removeAttribute("target");
$("#year").textContent = new Date().getFullYear();

/* ---------- language switch + word rotator ---------- */
let words = I18N.en.rot, wi = 0;
const rotEl = $("#rot");
function setLang(lang){
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => { const v = dict[el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
  $("#addrText").textContent  = CONFIG.address[lang];
  $("#hoursText").textContent = CONFIG.hours[lang];
  document.title = dict.page_title;
  words = dict.rot; wi = 0; rotEl.textContent = words[0];
  $$(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  try { localStorage.setItem("gm-lang", lang); } catch(e){}
}
$$(".lang-btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
let saved = null;
try { saved = localStorage.getItem("gm-lang"); } catch(e){}
setLang(saved === "bn" ? "bn" : "en");   // English by default

if (!reduce) setInterval(() => {
  rotEl.classList.add("out");
  setTimeout(() => { wi = (wi + 1) % words.length; rotEl.textContent = words[wi]; rotEl.classList.remove("out"); }, 350);
}, 2200);

/* ---------- mobile menu ---------- */
const header = $("#header"), burger = $("#burger"), nav = $("#nav");
const closeMenu = () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded","false"); };
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", closeMenu));

/* ---------- scroll reveal ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
}, {threshold:.15, rootMargin:"0px 0px -40px 0px"}) : null;
$$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

/* ---------- active nav link (scroll spy) ---------- */
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); });
  }, {rootMargin:"-45% 0px -50% 0px"});
  ["home","about","services","gallery","contact"].forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

/* ---------- scroll effects: header, progress, hero parallax, back-to-top ---------- */
const bar = $("#progress"), toTop = $("#toTop"), heroBg = $(".hero-bg"), heroIn = $(".hero-inner");
let ticking = false;
function onScroll(){
  const y = window.scrollY, h = document.documentElement;
  header.classList.toggle("scrolled", y > 30);
  bar.style.width = (y / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%";
  toTop.classList.toggle("show", y > 600);
  if (!reduce && y < innerHeight * 1.3) {
    heroBg.style.translate = "0 " + (y * 0.3) + "px";
    heroIn.style.translate = "0 " + (y * 0.15) + "px";
    heroIn.style.opacity   = Math.max(0, 1 - y / (innerHeight * 0.9));
  }
  ticking = false;
}
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive:true});
onScroll();
toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

/* ---------- gallery lightbox ---------- */
const lb = $("#lightbox"), lbImg = $("img", lb);
$$(".g-item").forEach(b => b.addEventListener("click", () => {
  lbImg.src = b.dataset.full; lbImg.alt = $("img", b).alt; lb.hidden = false;
}));
lb.addEventListener("click", () => lb.hidden = true);
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

/* ---------- button ripple (all devices) ---------- */
$$(".btn").forEach(btn => btn.addEventListener("pointerdown", e => {
  const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
  const d = document.createElement("span");
  d.className = "ripple";
  d.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s/2}px;top:${e.clientY - r.top - s/2}px`;
  btn.appendChild(d);
  d.addEventListener("animationend", () => d.remove());
}));

/* ---------- mouse-only effects: tilt, magnetic buttons, custom cursor ---------- */
if (fine && !reduce) {
  // 3D tilt on cards
  $$(".tilt").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg)`;
    });
    el.addEventListener("pointerleave", () => el.style.transform = "");
  });

  // magnetic buttons
  $$(".btn").forEach(btn => {
    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.translate = `${((e.clientX - r.left - r.width/2) * .18).toFixed(1)}px ${((e.clientY - r.top - r.height/2) * .25).toFixed(1)}px`;
    });
    btn.addEventListener("pointerleave", () => btn.style.translate = "");
  });

  // custom cursor
  const dot = $("#cDot"), ring = $("#cRing");
  document.body.classList.add("has-cursor");
  let mx = 0, my = 0, rx = 0, ry = 0, seen = false;
  document.addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    if (!seen) { seen = true; rx = mx; ry = my; dot.classList.add("show"); ring.classList.add("show"); }
  });
  (function loop(){
    rx += (mx - rx) * .16; ry += (my - ry) * .16;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
  const hoverSel = "a,button,.g-item,.svc,.why-item,.tilt";
  document.addEventListener("pointerover", e => ring.classList.toggle("hover", !!e.target.closest(hoverSel)));
  document.addEventListener("pointerdown", () => ring.classList.add("down"));
  document.addEventListener("pointerup",   () => ring.classList.remove("down"));
  document.documentElement.addEventListener("mouseleave", () => { dot.classList.remove("show"); ring.classList.remove("show"); });
  document.documentElement.addEventListener("mouseenter", () => { if (seen) { dot.classList.add("show"); ring.classList.add("show"); } });

  // gold spark burst on click
  document.addEventListener("click", e => {
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("span"), a = (Math.PI * 2 / 8) * i, d = 26 + Math.random() * 22;
      s.className = "burst";
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px`;
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  });
}
