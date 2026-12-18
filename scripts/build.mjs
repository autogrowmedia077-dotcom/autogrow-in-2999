import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const siteUrl = "https://autogrowmedia.in";
const today = "2026-12-12";
const updatedToday = "2026-12-13";
const publisher = {
  name: "AutoGrow Media",
  legalName: "PinnaclePlus (Gadget Glitz Mobile Accessories)",
  email: "auto.grow.media077@gmail.com",
  address: "31, Indra Market, Jabalpur, Madhya Pradesh 482001",
  street: "31, Indra Market",
  city: "Jabalpur",
  region: "Madhya Pradesh",
  postal: "482001",
};
const PAY = "https://payments.cashfree.com/forms/autogrow-instagram-autopilot";
const css = readFileSync(path.join(root, "scripts", "base.css"), "utf8");

const esc = (v = "") => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const absolute = (u) => (u.startsWith("http") ? u : siteUrl + (u.startsWith("/") ? u : "/" + u));
const write = (file, content) => { mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, content); };
const formatDate = (d) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(`${d}T00:00:00+05:30`));

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "AutoGrow Media",
  legalName: publisher.legalName,
  url: `${siteUrl}/`,
  email: publisher.email,
  address: { "@type": "PostalAddress", streetAddress: publisher.street, addressLocality: publisher.city, addressRegion: publisher.region, postalCode: publisher.postal, addressCountry: "IN" },
  description: "AutoGrow Media creates and posts 2 Instagram reels every day for local businesses in India.",
};
const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "AutoGrow Media", publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en-IN" };

const navItems = [
  ["/instagram-automation/", "Instagram automation", "automation"],
  ["/reels-for-local-businesses/", "Reels service", "reels"],
  ["/pricing/", "Pricing", "pricing"],
  ["/case-studies/", "Case studies", "cases"],
  ["/blog/", "Blog", "blog"],
  ["/about/", "About", "about"],
];
const navLink = (href, label, key, current) => `<a href="${href}"${key === current ? ' aria-current="page"' : ""}>${label}</a>`;
const footerLinks = [
  ["/instagram-automation/", "Instagram automation"],
  ["/reels-for-local-businesses/", "Reels service"],
  ["/pricing/", "Pricing"],
  ["/case-studies/", "Case studies"],
  ["/locations/jabalpur/", "Jabalpur"],
  ["/locations/indore/", "Indore"],
  ["/locations/bhopal/", "Bhopal"],
  ["/industries/coaching-institutes/", "Coaching institutes"],
  ["/industries/preschools/", "Preschools"],
  ["/industries/construction-and-interiors/", "Construction & interiors"],
  ["/blog/", "Blog"],
  ["/about/", "About"],
  ["/terms/", "Terms"],
  ["/privacy/", "Privacy"],
  ["/refund/", "Refund & cancellation"],
];

function metaTags({ title, description, canonicalPath, image, type = "website", article = null, noindex = false }) {
  const canonical = absolute(canonicalPath);
  const imageUrl = absolute(image);
  const articleMeta = article ? `
<meta property="article:published_time" content="${article.datePublished}T00:00:00+05:30">
<meta property="article:modified_time" content="${article.dateModified}T00:00:00+05:30">
<meta property="article:author" content="AutoGrow Media Team">
<meta property="article:section" content="${esc(article.category)}">` : "";
  return `
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="720">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="AutoGrow Media">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${imageUrl}">${articleMeta}`;
}

function layout({ title, description, canonicalPath, image, type = "website", jsonLd = [], current = "", body, article = null, noindex = false }) {
  const ld = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<link rel="icon" href="data:,">
<title>${esc(title)}</title>${metaTags({ title, description, canonicalPath, image, type, article, noindex })}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','3449297221944239');
fbq('track','PageView');
</script>
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join("\n")}
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-3MP8WB8S50"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-3MP8WB8S50');
</script>
</head>
<body>
<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=3449297221944239&ev=PageView&noscript=1" alt=""></noscript>
<header class="nav"><div class="wrap nav-in">
<a class="logo" href="/" aria-label="AutoGrow Media home"><span class="logo-mark"><i></i><i></i><i></i></span><span>AutoGrow <em>Media</em></span></a>
<nav class="nav-links" aria-label="Primary">${navItems.map(([h, l, k]) => navLink(h, l, k, current)).join("")}</nav>
<a class="btn" href="${PAY}" target="_blank" rel="noopener">Start for Rs 2,999/month</a>
</div></header>
<main><div class="wrap">${body}</div></main>
<footer><div class="wrap">
<p class="fbrand">AutoGrow Media · a service of ${publisher.legalName}, Jabalpur</p>
<p>${publisher.address}</p>
<p><a href="/contact/">Contact us</a></p>
<p>Results vary. We do not guarantee followers, views, sales or income.</p>
<nav class="footer-links" aria-label="Footer">${footerLinks.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</nav>
</div></footer>
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}

const ctaBlock = (heading, secondary = ["See what is included", "/pricing/"]) => `<aside class="cta"><h2>${heading}</h2><p>AutoGrow Media creates and posts 2 Instagram reels every day for your business: Rs 2,999 a month, 60 reels, no shooting or editing from your side.</p><p><a class="btn" href="${PAY}" target="_blank" rel="noopener">Start for Rs 2,999/month</a> <a class="btn btn-ghost" href="${secondary[1]}">${secondary[0]}</a></p></aside>`;

// ---------- blog ----------
function inlineMarkdown(text) {
  return esc(text).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>").replace(/\[(.+?)\]\((https?:\/\/[^)]+|\/[^)]*)\)/g, (m, label, href) => href.startsWith("http") && !href.includes("autogrowmedia.in") ? `<a href="${href}" target="_blank" rel="noopener">${label}</a>` : `<a href="${href}">${label}</a>`);
}
function markdownBlocks(markdown) {
  const lines = markdown.trim().split(/\r?\n/); const blocks = []; let paragraph = []; let list = []; let olist = [];
  const fp = () => { if (paragraph.length) blocks.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`); paragraph = []; };
  const ful = () => { if (list.length) blocks.push(`<ul>${list.map((i) => `<li>${inlineMarkdown(i)}</li>`).join("")}</ul>`); list = []; };
  const fol = () => { if (olist.length) blocks.push(`<ol>${olist.map((i) => `<li>${inlineMarkdown(i)}</li>`).join("")}</ol>`); olist = []; };
  const fl = () => { ful(); fol(); };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { fp(); fl(); continue; }
    if (line.startsWith("## ")) { fp(); fl(); blocks.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`); continue; }
    if (line.startsWith("### ")) { fp(); fl(); blocks.push(`<h3>${inlineMarkdown(line.slice(4))}</h3>`); continue; }
    if (line === "---") { fp(); fl(); blocks.push("<hr>"); continue; }
    if (line.startsWith("> ")) { fp(); fl(); blocks.push(`<blockquote><p>${inlineMarkdown(line.slice(2))}</p></blockquote>`); continue; }
    if (/^\d+\.\s/.test(line)) { fp(); ful(); olist.push(line.replace(/^\d+\.\s+/, "")); continue; }
    if (line.startsWith("- ")) { fp(); fol(); list.push(line.slice(2)); continue; }
    fl(); paragraph.push(line);
  }
  fp(); fl(); return blocks;
}
function parsePost(file) {
  const raw = readFileSync(file, "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter in ${file}`);
  const data = {};
  for (const line of match[1].split("\n")) { const i = line.indexOf(":"); if (i > -1) { const raw = line.slice(i + 1).trim(); data[line.slice(0, i).trim()] = /^"[\s\S]*"$/.test(raw) || /^'[\s\S]*'$/.test(raw) ? raw.slice(1, -1) : raw; } }
  const slug = path.basename(file, ".md");
  const words = match[2].trim().split(/\s+/).length;
  return { ...data, slug, body: match[2], readingTime: Math.max(1, Math.ceil(words / 200)) };
}

for (const route of ["blog", "assets", "instagram-automation", "reels-for-local-businesses", "pricing", "case-studies", "locations", "about", "terms", "privacy", "refund"]) {
  rmSync(path.join(root, route), { recursive: true, force: true });
}
write(path.join(root, "assets", "site.css"), css);

const posts = readdirSync(path.join(root, "content", "blog")).filter((f) => f.endsWith(".md")).map((f) => parsePost(path.join(root, "content", "blog", f))).sort((a, b) => b.datePublished.localeCompare(a.datePublished));

for (const post of posts) {
  const canonicalPath = `/blog/${post.slug}/`;
  const blocks = markdownBlocks(post.body);
  if (post.cta !== "false") blocks.splice(Math.max(3, Math.floor(blocks.length * 0.45)), 0, ctaBlock("Want daily reels without daily work?"));
  const jsonLd = [
    organizationLd,
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, image: [absolute(post.image)], datePublished: `${post.datePublished}T00:00:00+05:30`, dateModified: `${post.dateModified}T00:00:00+05:30`, author: { "@type": "Organization", name: "AutoGrow Media Team", url: `${siteUrl}/about/` }, publisher: { "@id": `${siteUrl}/#organization` }, mainEntityOfPage: { "@type": "WebPage", "@id": absolute(canonicalPath) } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` }, { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog/` }, { "@type": "ListItem", position: 3, name: post.title, item: absolute(canonicalPath) }] },
  ];
  const ctaAside = post.cta === "false" ? "" : ctaBlock("Keep your Instagram active every day");
  const sourcesAt = blocks.indexOf("<h2>Sources</h2>");
  const bodyBlocks = sourcesAt > -1 ? [...blocks.slice(0, sourcesAt), ctaAside, ...blocks.slice(sourcesAt)] : [...blocks, ctaAside];
  const body = `<article class="article">
<span class="badge">${esc(post.category)}</span>
<h1>${esc(post.title)}</h1>
<p class="lead">${esc(post.description)}</p>
<div class="meta"><span>By AutoGrow Media Team</span><span>Published ${formatDate(post.datePublished)}</span><span>Updated ${formatDate(post.dateModified)}</span><span>${post.readingTime} min read</span></div>
<img class="hero-img" src="${post.image}" alt="${esc(post.imageAlt)}" width="1280" height="720" fetchpriority="high" decoding="async">
${bodyBlocks.filter(Boolean).join("\n")}${post.cta === "false" ? "\n" : ""}
</article>`;
  write(path.join(root, "blog", post.slug, "index.html"), layout({ title: `${post.seoTitle || post.title} | AutoGrow Media`, description: post.description, canonicalPath, image: post.image, type: "article", article: post, jsonLd, current: "blog", body }));
}

const blogCards = posts.map((post) => `<article class="card">
<a href="/blog/${post.slug}/"><img src="${post.image}" alt="${esc(post.imageAlt)}" width="1280" height="720" loading="lazy" decoding="async"></a>
<div class="card-body"><span class="badge">${esc(post.category)}</span>
<h2><a href="/blog/${post.slug}/">${esc(post.title)}</a></h2>
<p>${esc(post.description)}</p>
<div class="meta"><span>${formatDate(post.datePublished)}</span><span>${post.readingTime} min read</span></div></div>
</article>`).join("\n");
write(path.join(root, "blog", "index.html"), layout({
  title: "AutoGrow Media Blog — Instagram Growth for Local Businesses",
  description: "Practical Instagram guides for Indian local businesses: daily reels, consistency, content ideas, costs and how customers find you on Instagram.",
  canonicalPath: "/blog/",
  image: posts[0]?.image || "/images/blog/instagram-reels-daily-posting-local-business-guide.jpg",
  current: "blog",
  jsonLd: [organizationLd, { "@context": "https://schema.org", "@type": "CollectionPage", name: "AutoGrow Media Blog", url: `${siteUrl}/blog/` }],
  body: `<span class="eyebrow">AutoGrow Media Blog</span><h1>Instagram growth, made practical.</h1><p class="lead">Simple guides for local businesses that want to stay visible on Instagram without spending every day shooting and editing.</p><section class="cards">${blogCards}</section>`,
}));

// ---------- content pages ----------
const faqLd = (items) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const serviceLd = (name, description, path, areaServed = { "@type": "Country", name: "India" }) => ({ "@context": "https://schema.org", "@type": "Service", name, serviceType: "Instagram content creation and daily posting", description, provider: { "@id": `${siteUrl}/#organization` }, areaServed, url: absolute(path), offers: { "@type": "Offer", price: "2999", priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${siteUrl}/pricing/`, description: "Rs 2,999 per month for one business: 2 reels a day, up to 60 reels a month, made and posted for you." } });
const breadcrumbLd = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })) });
const faqHtml = (items) => `<section><h2>Questions</h2><div class="faq-list">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;

const pages = {};

pages["instagram-automation"] = {
  title: "Instagram Automation: 2 Reels a Day | AutoGrow Media",
  updated: updatedToday,
  description: "We plan, make and post 2 Instagram reels every day for your business. Rs 2,999 a month, up to 60 reels, setup in 24 to 48 hours. No shooting or editing.",
  current: "automation",
  priority: "0.9",
  body: `<span class="eyebrow">Instagram automation</span>
<h1>Instagram automation for local businesses</h1>
<p class="lead">We plan the topics, make the videos, write the captions and post 2 reels every day to your Instagram. You do not shoot, edit, write or upload anything.</p>
<div class="meta"><span>Rs 2,999 per month</span><span>Up to 60 reels a month</span><span>Setup in 24 to 48 hours</span></div>
<h2>What "Instagram automation" means here</h2>
<p>It means the content side of Instagram is handled for you. Every day, two reels go out on your account: one at 12 PM and one at 7 PM (we can move these times). Each one is made for your business, with your name on it, in the language you choose.</p>
<p>What it does not mean: we do not run your account for engagement, we do not reply to your customers' comments, and we do not use bots to add followers. Your account stays yours. We never ask for your Instagram password; the connection is made through a secure step during onboarding.</p>
<h2>Who this is for</h2>
<p>Local businesses that want to stay visible on Instagram but cannot produce content every day. Most of our customers are:</p>
<ul>
<li>Coaching classes, schools and preschools</li>
<li>Salons, skin and beauty academies</li>
<li>Clinics, gyms and fitness studios</li>
<li>Shops, showrooms and boutiques</li>
<li>Restaurants and cafés</li>
<li>Real estate, construction and interior businesses</li>
</ul>
<p>If you already post once a week and it takes your whole evening, this is built for you.</p>
<h2>What you get every month</h2>
<ul>
<li><strong>2 reels every day</strong>, up to 60 reels in a monthly cycle</li>
<li><strong>Topics and scripts</strong> planned around your business, your services and your city</li>
<li><strong>Captions and hashtags</strong> in simple Hinglish or English, your choice</li>
<li><strong>Automatic posting</strong> on a fixed daily schedule</li>
<li><strong>Your branding</strong> on every reel: your business name, your colours, your contact</li>
<li><strong>Changes on request</strong>: if a topic or style is not right, tell us and we change it</li>
</ul>
<h2>How it works</h2>
<ol class="steps">
<li><strong>You pay for the month.</strong> One payment of Rs 2,999 on the secure payment page.</li>
<li><strong>You fill the onboarding form.</strong> Business name, city, services, and any photos or clips you want used.</li>
<li><strong>We connect your Instagram.</strong> A secure connection step, no password shared in chat.</li>
<li><strong>Reels start going out.</strong> 2 a day, on schedule, for the rest of your paid month.</li>
</ol>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, which works out to about Rs 50 per reel across 60 reels. There is no joining fee, no contract and no auto-charge on a saved card: you pay for one month at a time.</p>
${ctaBlock("Two reels a day, starting this week")}
<h2>What we do not promise</h2>
<p>We do not guarantee followers, views, enquiries or sales, and nobody honestly can. What we do promise is delivery: two reels a day, made for your business, posted on schedule. More consistent posting gives your account more chances to be found. What happens after that depends on your business, your market and your audience.</p>
<h2>Who we do this for</h2>
<p>Most of our work is with businesses that sell to people nearby. The reels change with the trade: what a coaching institute has to show a parent is not what a construction firm has to show a customer. We have written up what each one needs, with the delivery we have actually done for that trade:</p>
<ul>
<li><a href="/industries/coaching-institutes/">Instagram automation for coaching institutes</a></li>
<li><a href="/industries/preschools/">Instagram automation for preschools</a></li>
<li><a href="/industries/construction-and-interiors/">Instagram automation for construction and interior businesses</a></li>
</ul>
${faqHtml([
  ["Do I have to shoot or edit anything?", "No. We make the reels. If you want your own photos, clips or logo used, you can share them during onboarding."],
  ["Will you post without asking me first?", "Yes. Reels go out on the schedule set during onboarding. You can ask for a change of topic or style at any time, and you can see everything on your own profile."],
  ["Do you need my Instagram password?", "No. We never ask for your password in chat or on this website. The account is connected through a secure connection step during onboarding."],
  ["Can I choose the topics?", "You set the direction during onboarding: your services, your city, the language. After that we plan the topics and you can correct them whenever you want."],
  ["What if I do not like a reel?", "Tell us and we will change the style or the topics for the next ones. Reels that are already posted can be removed from your account by you at any time."],
  ["How do I stop?", "Email us at auto.grow.media077@gmail.com. Your service continues to the end of the month you paid for, and you are not charged again after that."],
])}`,
  jsonLd: [organizationLd, serviceLd("Instagram automation for local businesses", "AutoGrow Media plans, creates and posts 2 Instagram reels every day for one business, up to 60 reels a month.", "/instagram-automation/"),
    faqLd([["Do I have to shoot or edit anything?", "No. We make the reels. If you want your own photos, clips or logo used, you can share them during onboarding."], ["Do you need my Instagram password?", "No. We never ask for your password in chat or on this website. The account is connected through a secure connection step during onboarding."], ["What does it cost?", "Rs 2,999 per month for one business, up to 60 reels a month, posted for you."]]),
    breadcrumbLd([["Home", "/"], ["Instagram automation", "/instagram-automation/"]])],
};

pages["reels-for-local-businesses"] = {
  title: "Daily Instagram Reels for Local Businesses | AutoGrow Media",
  updated: updatedToday,
  description: "Daily Instagram reels for local businesses: 2 reels a day, made from your own photos and clips or our visuals, posted for you. Rs 2,999 a month.",
  current: "reels",
  priority: "0.9",
  body: `<span class="eyebrow">Reels service</span>
<h1>Instagram reels for your local business</h1>
<p class="lead">Two reels a day, made for your business and posted to your account. You send us your photos and clips once; we handle everything after that.</p>
<h2>Why reels, and why every day</h2>
<p>Reels are how people who do not follow you yet find you. A shop, a class or a clinic that posts once a month looks closed to someone checking the profile before they visit. Posting every day does not make you famous; it keeps you in front of the people who are already looking, and it gives new people more chances to come across you.</p>
<p>We are not going to tell you a number of views you will get. Nobody can promise that honestly. What we control is that the reels exist, look decent and go out on time.</p>
<h2>What our reels are made of</h2>
<p>Every reel is built around your business, not generic stock motivation. The mix we use most:</p>
<ul>
<li><strong>Service explainers</strong>: what you do, in 20 to 30 seconds, with your name and contact at the end</li>
<li><strong>Customer questions</strong>: the things people ask you on the phone, answered once so you can send the reel instead</li>
<li><strong>Your work</strong>: projects, classes, before and after, the shop floor, the team</li>
<li><strong>Offers and timings</strong>: admission open, new stock, festival hours</li>
<li><strong>Local context</strong>: your area, your city, who you serve</li>
</ul>
<p>Where the footage comes from: your own photos and clips, the content already on your Instagram, or our own visuals in your colours. We do not reuse another business's footage, and we do not put invented numbers or fake reviews in your reels.</p>
<h2>What a month looks like</h2>
<ul>
<li>Up to 60 reels, 2 every day, at 12 PM and 7 PM</li>
<li>Hindi, English, Hinglish or a mix, whatever your customers speak</li>
<li>Captions and hashtags written for the reel, not copied across all of them</li>
<li>Your business name, logo and contact on every reel</li>
</ul>
<h2>What we need from you</h2>
<p>Once, at the start: your business details, your services, your city, and any photos or short clips you already have. After that, nothing. If you get new stock, a new batch or a new branch, send it whenever you like and we will use it.</p>
${ctaBlock("Start your daily reels this week")}
${faqHtml([
  ["Do you need my own videos?", "No. Your photos and clips make the reels more specific to you, but if you have none we build them from our own visuals in your colours."],
  ["Can you use my logo and phone number?", "Yes, both are part of onboarding. Your name, logo and contact go on the reels you approve during setup."],
  ["Will the reels be in Hindi or English?", "Your choice. We can also do one of each per day if your customers are mixed."],
  ["Can I see the reels before they post?", "Reels go out on schedule, so you see them on your profile as they post. If a style is wrong, tell us and we change the next batch."],
])}`,
  jsonLd: [organizationLd, serviceLd("Instagram reels for local businesses", "Daily Instagram reels for local businesses: 2 reels a day made and posted, up to 60 a month.", "/reels-for-local-businesses/"),
    breadcrumbLd([["Home", "/"], ["Reels service", "/reels-for-local-businesses/"]])],
};

pages["pricing"] = {
  title: "Pricing: Rs 2,999 for Daily Instagram Reels | AutoGrow Media",
  updated: updatedToday,
  description: "One plan: Rs 2,999 per month for 2 Instagram reels a day, up to 60 reels, made and posted for your business. No joining fee, no contract, no auto-charge.",
  current: "pricing",
  priority: "0.9",
  body: `<span class="eyebrow">Pricing</span>
<h1>One plan. Rs 2,999 a month.</h1>
<p class="lead">Everything below is included for one business. There is no second plan to compare and no joining fee.</p>
<div class="price-card">
<div class="price-label">AUTOGROW INSTAGRAM AUTOPILOT</div>
<div class="price-big"><span class="rs">Rs</span><span class="amt">2,999</span><span class="per">/ month</span></div>
<p class="mut">2 reels every day, up to 60 reels a month, made and posted for you.</p>
<div class="per-reel">Rs 2,999 ÷ 60 reels = <b>about Rs 50 per reel</b><span>One paid reel from a video editor usually costs far more than that, before you count the ideas, captions and posting.</span></div>
<h2>What is included</h2>
<ul class="price-list">
<li>2 reels daily, up to 60 a month</li>
<li>Ideas and scripts for your business</li>
<li>Captions and hashtags</li>
<li>Automatic posting to your Instagram</li>
<li>Your branding, name and contact on every reel</li>
<li>Setup in 24 to 48 hours</li>
<li>Changes to topics and style on request</li>
</ul>
<h2>What is not included</h2>
<ul>
<li><strong>Ad spend.</strong> This is organic posting, not paid ads. If you want ads, that is a separate budget paid to Meta.</li>
<li><strong>Extra businesses or accounts.</strong> One plan covers one business and one Instagram account.</li>
<li><strong>Engagement work.</strong> We do not reply to comments or DMs for you, and we do not sell followers.</li>
<li><strong>Websites.</strong> A website is a separate service and a separate price.</li>
<li><strong>Shoots.</strong> We do not send a camera crew. Reels are built from your photos and clips or our visuals.</li>
</ul>
<h2>How payment works</h2>
<p>You pay one month at a time on a secure Cashfree payment page. There is no auto-renewal on a saved card and no lock-in: if you do not pay for the next month, the service stops at the end of the month you paid for.</p>
<h2>Refund and cancellation</h2>
<p>Refunds apply when the service was not delivered. Every request is investigated against our posting records for your account. Low views, fewer followers or fewer sales are not grounds for a refund, because we never promise them. The full terms are on the <a href="/refund/">refund and cancellation page</a>.</p>
${ctaBlock("Start for Rs 2,999 this month", ["Read the refund terms", "/refund/"])}
${faqHtml([
  ["Is there a cheaper or bigger plan?", "No. There is one plan: Rs 2,999 a month for one business, up to 60 reels."],
  ["Do I have to pay again after a month?", "Only if you want to continue. Each payment covers one month. We do not auto-charge a saved card."],
  ["What if I want more than 2 reels a day?", "Tell us. A second business or a higher volume is a separate arrangement, quoted separately."],
  ["Do you charge for setup?", "No. Setup is included and usually done within 24 to 48 hours of your onboarding form."],
])}`,
  jsonLd: [organizationLd, serviceLd("AutoGrow Instagram Autopilot", "2 Instagram reels every day, up to 60 a month, made and posted for one business.", "/pricing/"),
    faqLd([
      ["Is there a cheaper or bigger plan?", "No. There is one plan: Rs 2,999 a month for one business, up to 60 reels."],
      ["Do I have to pay again after a month?", "Only if you want to continue. Each payment covers one month. We do not auto-charge a saved card."],
      ["What if I want more than 2 reels a day?", "Tell us. A second business or a higher volume is a separate arrangement, quoted separately."],
      ["Do you charge for setup?", "No. Setup is included and usually done within 24 to 48 hours of your onboarding form."],
    ]),
    breadcrumbLd([["Home", "/"], ["Pricing", "/pricing/"]])],
};

pages["case-studies"] = {
  title: "Case Studies: Instagram Reels We Delivered | AutoGrow Media",
  updated: updatedToday,
  description: "The businesses that run on the AutoGrow Instagram Autopilot plan, named, with the month each started, and the delivery facts from their reel cycles.",
  current: "cases",
  priority: "0.7",
  body: `<span class="eyebrow">Case studies</span>
<h1>What we actually delivered</h1>
<p class="lead">Every entry below is a real customer cycle: a business that paid, connected their account, and had reels made and posted on a schedule. We list what we delivered, not what we wish had happened.</p>
<div class="note-box"><p><strong>Two things we deliberately do not do here.</strong> First, we do not print views, follower counts, income or "reach" figures, because we do not have reliable access to every client's Instagram analytics and we will not put numbers on this page that we cannot check. Second, we name the businesses we work with and nothing more about them. If you are a customer and you want your business removed from this page, tell us and it comes off the same day.</p></div>
<h2>Customers on the plan</h2>
<p>These are the businesses that have paid for the Instagram Autopilot plan, with the month each one started. We list what the business does and when it began. We do not publish their numbers, their income, or anything they have not put on their own public page.</p>
<ul class="customer-list">
<li><strong>Aditi Institute of Housing Society Management</strong>, Mumbai. Courses in housing-society management, society accounting and facility management for homemakers, retirees and freshers. Started November 2026. <a href="https://www.instagram.com/aditiinstitute/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>Patil Ujjwal Coaching Classes</strong>, Pune. Classes 5 to 12, CBSE and State board, with JEE, NEET and MHT-CET batches. Started November 2026. <a href="https://www.instagram.com/pucc_28/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>Shemrock Riverdale School</strong>, Haridwar. Preschool and primary school, part of the Shemrock chain. Started November 2026. <a href="https://www.instagram.com/shemrockschoolharidwar/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>G-Champ Abacus</strong>. Abacus and mental-maths classes, sold to parents and as a franchise. Started November 2026. <a href="https://www.instagram.com/g.champ.abacus/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>Pyropeel Skin Academy</strong>. Skin-treatment and salon training courses. Started November 2026. <a href="https://www.instagram.com/pyropeel_skin_academy/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>Brothers Construction &amp; Interior</strong>, Patna. Construction and interior work for homes and shops. Started November 2026. <a href="https://www.instagram.com/brothersconstruction.interior/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>Sanskriti Science Tutorials</strong>, Mumbai. Science coaching for classes 8 to 12, JEE, NEET and MHT-CET. Started December 2026. <a href="https://www.instagram.com/sanskritiscience/" target="_blank" rel="noopener">Instagram</a></li>
<li><strong>INSPECT Educare (Thrive in Careers)</strong>, Bengaluru. Leadership and career training programmes. Started December 2026.</li>
<li><strong>An AI and technology explainer page</strong>, run by Abir Kumar Chandra. Started December 2026. <a href="https://www.instagram.com/abir.chandra10/" target="_blank" rel="noopener">Instagram</a></li>
</ul>
<p>That list is not everyone who has paid. It is everyone whose payment and start month we can confirm from our own records, and whose business we can describe without guessing. Where we could not confirm either, the business is not listed.</p>
<h2>The cycles</h2>
<div class="case-grid">
<article class="case">
<span class="badge">Education · Mumbai</span>
<h3>Aditi Institute of Housing Society Management</h3>
<p>A Mumbai institute that teaches housing-society management, society accounting and facility management to homemakers, retirees and freshers.</p>
<ul><li>60-reel cycle, 2 reels a day</li><li>Posted at 12 PM and 7 PM from 19 November 2026</li><li>Built from the institute's own classroom photos and course topics</li><li>Topics kept to what the course covers; no placement or income claims</li></ul>
</article>
<article class="case">
<span class="badge">Education franchise</span>
<h3>G-Champ Abacus</h3>
<p>A franchise brand selling abacus classes to parents and franchise opportunities to partners.</p>
<ul><li>60 reels made in one batch, 2 posted a day</li><li>Hindi, Marathi and English versions</li><li>Posted at 12 PM and 7 PM from 27 November 2026</li><li>Two reel types: parent-facing admission reels and partner-facing franchise reels</li></ul>
</article>
<article class="case">
<span class="badge">Coaching · Pune</span>
<h3>Patil Ujjwal Coaching Classes</h3>
<p>A Pune coaching institute teaching CBSE, State board, JEE, NEET and MHT-CET batches.</p>
<ul><li>60-reel cycle, 2 reels a day</li><li>Posted at 12 PM and 7 PM from 27 November 2026</li><li>Their account had posters and photos but no reels, so reels were built from their own posters, logo and staff photos</li><li>Contact number on the end card changed mid-cycle at the client's request</li></ul>
</article>
<article class="case">
<span class="badge">Preschool · Haridwar</span>
<h3>Shemrock Riverdale School</h3>
<p>A preschool in Haridwar, part of a national preschool chain.</p>
<ul><li>60 reels, 30 to 38 seconds each</li><li>40 in Hindi, 20 in English</li><li>Posted at 12 PM and 7 PM from 1 December 2026</li><li>Built from the school's own event and festival footage and videos</li><li>School claims like "best preschool" and free-admission lines were left out of the reels</li></ul>
</article>
<article class="case">
<span class="badge">Construction · Patna</span>
<h3>Brothers Construction &amp; Interior</h3>
<p>A Patna business doing construction and interior work for homes and shops.</p>
<ul><li>60-reel cycle, 2 reels a day</li><li>35-second reels with voice-over, Hindi and Indian-accent English</li><li>Posted at 12 PM and 7 PM from 28 November 2026</li><li>Built from the client's own project clips and site photos</li></ul>
</article>
</div>
<h2>What these cycles show, and what they do not</h2>
<p>They show delivery: 60 reels per cycle, made for that business, posted twice a day, on schedule, from material the client actually owns. They do not show growth, because we are not going to present a view count as proof of a business result.</p>
<p>If you want to judge us on something other than our own page, ask for the profile of a business we run, or read our <a href="/refund/">refund and cancellation terms</a> and <a href="/pricing/">what is included</a> first.</p>
${ctaBlock("Run your own 60-reel cycle")}`,
  jsonLd: [organizationLd, breadcrumbLd([["Home", "/"], ["Case studies", "/case-studies/"]])],
};

const cityPage = (city, current, body, extraLd) => ({ current: "cases", priority: "0.6", body, jsonLd: [organizationLd, serviceLd(`Instagram automation and reels service for businesses in ${city}`, `AutoGrow Media makes and posts 2 Instagram reels a day for businesses in ${city}, up to 60 reels a month.`, current), ...extraLd] });

pages["locations/jabalpur"] = {
  title: "Instagram Automation in Jabalpur | AutoGrow Media",
  updated: updatedToday,
  description: "Daily Instagram reels for Jabalpur businesses. We are based at Indra Market, Jabalpur: 2 reels a day, up to 60 a month, posted for you. Rs 2,999 a month.",
  priority: "0.7",
  body: `<span class="eyebrow">Jabalpur</span>
<h1>Instagram automation and reels service in Jabalpur</h1>
<p class="lead">We are a Jabalpur business. Our office is at 31, Indra Market, and we make and post 2 Instagram reels a day for shops, classes and clinics in the city.</p>
<h2>Why local businesses here need it more than they think</h2>
<p>In Jabalpur, a customer who hears about a shop usually checks Instagram before visiting. If the last post is from three months ago, the shop looks shut, even when it is busy. Most local businesses here post in bursts: three reels in one week, then nothing for a month. The problem is not quality. It is that nobody has time every single day.</p>
<p>That is the whole reason this service exists: two reels a day, made for your business, without you touching your phone.</p>
<h2>Who we work with in Jabalpur</h2>
<ul>
<li>Coaching classes and schools (admissions, batches, results you can actually show)</li>
<li>Mobile, electronics and accessory shops (new stock, offers, repairs)</li>
<li>Salons, beauty parlours and skin clinics</li>
<li>Boutiques and clothing shops (new arrivals, sizes, fabric)</li>
<li>Restaurants, cafés and sweet shops (menu, timings, festival specials)</li>
<li>Gyms, clinics and local service businesses</li>
</ul>
<h2>Working with us locally</h2>
<p>Because we are in the same city, you can meet us at the Indra Market office by appointment, or we can work remotely. Either way, the work is the same: your details and photos go into onboarding, your Instagram is connected through a secure step, and the reels start the next day.</p>
<p>Hindi, English or a mix: you choose, and most Jabalpur businesses choose Hindi with some English words, because that is how their customers talk.</p>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, up to 60 reels, posted at 12 PM and 7 PM. There is no separate local rate and no joining fee.</p>
${ctaBlock("Start with your own city's customers")}
${faqHtml([
  ["Can we meet in person?", "Yes, by appointment, at 31 Indra Market, Jabalpur. Use our contact form to request an appointment."],
  ["Do you only work with Jabalpur businesses?", "No, but Jabalpur is where we are based, and most of our earliest customers are local businesses here and in nearby cities."],
  ["Do you need photos of my shop?", "They help, and we will ask for a few during onboarding. If you have none, we build the reels from our own visuals in your colours."],
])}`,
  jsonLd: [organizationLd, serviceLd("Instagram automation for Jabalpur businesses", "AutoGrow Media makes and posts 2 Instagram reels a day for businesses in Jabalpur, up to 60 reels a month.", "/locations/jabalpur/", [{ "@type": "City", name: "Jabalpur" }, { "@type": "Country", name: "India" }]),
    faqLd([["Can we meet in person?", "Yes, by appointment, at 31 Indra Market, Jabalpur. Use our contact form to request an appointment."], ["Do you only work with Jabalpur businesses?", "No, but Jabalpur is where we are based, and most of our earliest customers are local businesses here and in nearby cities."], ["Do you need photos of my shop?", "They help, and we will ask for a few during onboarding. If you have none, we build the reels from our own visuals in your colours."]]),
    breadcrumbLd([["Home", "/"], ["Jabalpur", "/locations/jabalpur/"]])],
};

pages["locations/indore"] = {
  title: "Instagram Reels for Indore Businesses | AutoGrow Media",
  updated: updatedToday,
  description: "Daily Instagram reels for Indore businesses, delivered remotely: 2 reels a day, up to 60 a month, made and posted for you. Rs 2,999 a month.",
  priority: "0.6",
  body: `<span class="eyebrow">Indore</span>
<h1>Instagram reels service for businesses in Indore</h1>
<p class="lead">We make and post 2 Instagram reels a day for Indore businesses. There is no office in Indore and no local visit: the whole service runs on WhatsApp and a secure account connection.</p>
<h2>Built for businesses that are already busy</h2>
<p>Indore moves fast. Showrooms, cafés and clinics here run on walk-ins and referrals, and Instagram has become the place people check before they decide. The businesses that look active get the enquiry; the ones that look dormant get skipped, even when the work is good.</p>
<p>Our customers in this situation usually have one of two problems: no time to shoot, or no idea what to post. This service removes both. You send photos and details once, and two reels go out every day after that.</p>
<h2>What we make for Indore businesses</h2>
<ul>
<li><strong>Retail and showrooms</strong>: new arrivals, sizes, price ranges, store timings</li>
<li><strong>Cafés and restaurants</strong>: menu highlights, new dishes, weekend offers</li>
<li><strong>Clinics and wellness</strong>: what you treat, how a first visit works, common questions</li>
<li><strong>Coaching and academies</strong>: batches, admission windows, course structure</li>
<li><strong>D2C and local brands</strong>: product explainers, how to order, delivery details</li>
</ul>
<h2>How remote delivery works</h2>
<ol class="steps">
<li>You pay for the month on the secure payment page.</li>
<li>You fill one onboarding form: business, services, area, language, photos or clips.</li>
<li>We connect your Instagram through a secure step; you never share your password in chat.</li>
<li>Reels start going out at 12 PM and 7 PM, and you can ask for topic or style changes any time.</li>
</ol>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, up to 60 reels. The price is the same whether you are in Indore, Bhopal or Jabalpur; there is no travel or local-office charge because there is no travel.</p>
${ctaBlock("Start your Indore reels this week")}
${faqHtml([
  ["Do you need to visit my shop?", "No. Everything is done remotely. Photos and short clips from your phone are enough, and we can work from your existing Instagram content."],
  ["Is the price different for Indore?", "No. One plan, Rs 2,999 a month, wherever you are in India."],
  ["How do you know my customers' language?", "You tell us during onboarding. Most Indore businesses pick Hindi with English words, or English for a premium audience."],
])}`,
  jsonLd: [organizationLd, serviceLd("Instagram reels service for Indore businesses", "AutoGrow Media makes and posts 2 Instagram reels a day for businesses in Indore, delivered remotely, up to 60 reels a month.", "/locations/indore/", [{ "@type": "City", name: "Indore" }, { "@type": "Country", name: "India" }]),
    faqLd([["Do you need to visit my shop?", "No. Everything is done remotely. Photos and short clips from your phone are enough, and we can work from your existing Instagram content."], ["Is the price different for Indore?", "No. One plan, Rs 2,999 a month, wherever you are in India."], ["How do you know my customers' language?", "You tell us during onboarding. Most Indore businesses pick Hindi with English words, or English for a premium audience."]]),
    breadcrumbLd([["Home", "/"], ["Indore", "/locations/indore/"]])],
};

pages["locations/bhopal"] = {
  title: "Instagram Automation in Bhopal | AutoGrow Media",
  updated: updatedToday,
  description: "Instagram automation for Bhopal businesses: 2 reels a day made and posted for you, up to 60 reels a month, Rs 2,999. Run remotely from our Jabalpur office.",
  priority: "0.6",
  body: `<span class="eyebrow">Bhopal</span>
<h1>Instagram automation for businesses in Bhopal</h1>
<p class="lead">Two Instagram reels a day, made and posted for your Bhopal business. We run it from our Jabalpur office: same state, same time zone, same language, no local office needed.</p>
<h2>The problem we solve in Bhopal</h2>
<p>Most Bhopal businesses we speak to have a decent Instagram page that goes quiet. A coaching institute posts during admissions and disappears after. A clinic posts a festival greeting and nothing else. A restaurant posts one photo a month. Every gap makes the page look less alive than the business actually is.</p>
<p>Our job is the boring part: decide the topics, make the videos, write the captions, post twice a day, every day, for the month you paid for.</p>
<h2>What we make</h2>
<ul>
<li><strong>Coaching institutes</strong>: batches, faculty, course structure, admission windows, common parent questions</li>
<li><strong>Clinics and hospitals</strong>: what you treat, how to book, what a first visit looks like</li>
<li><strong>Retail and local brands</strong>: new stock, offers, delivery, store timings</li>
<li><strong>Restaurants and cafés</strong>: menu highlights, new dishes, festival timings</li>
</ul>
<p>Everything is made from your details, your photos and clips, or our own visuals in your colours. Your name, logo and contact are on every reel. No invented numbers, no fake reviews, no "best in Bhopal" claims we cannot back.</p>
<h2>Same state, no office needed</h2>
<p>We are in Madhya Pradesh, so scheduling, language and follow-up are straightforward: Hindi-first reels with English where it helps, and a person who answers on WhatsApp during the same working hours. You do not need to visit us, and we do not need to visit you. One onboarding form, one secure account connection, then reels.</p>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, up to 60 reels, posted at 12 PM and 7 PM. No joining fee, no contract, no auto-charge on a saved card.</p>
${ctaBlock("Start your Bhopal reels this week")}
${faqHtml([
  ["Do you have an office in Bhopal?", "No. We are based in Jabalpur and deliver everything remotely over WhatsApp. There is no local visit and no extra charge for it."],
  ["Can the reels be in Hindi?", "Yes. Hindi-first is the default for most Bhopal businesses, with English words where they help."],
  ["What do you need from me to start?", "Payment for the month, one onboarding form with your business details and photos, and a few minutes to connect your Instagram through the secure step."],
])}`,
  jsonLd: [organizationLd, serviceLd("Instagram automation for Bhopal businesses", "AutoGrow Media makes and posts 2 Instagram reels a day for businesses in Bhopal, delivered remotely from Jabalpur.", "/locations/bhopal/", [{ "@type": "City", name: "Bhopal" }, { "@type": "Country", name: "India" }]),
    faqLd([["Do you have an office in Bhopal?", "No. We are based in Jabalpur and deliver everything remotely over WhatsApp. There is no local visit and no extra charge for it."], ["Can the reels be in Hindi?", "Yes. Hindi-first is the default for most Bhopal businesses, with English words where they help."], ["What do you need from me to start?", "Payment for the month, one onboarding form with your business details and photos, and a few minutes to connect your Instagram through the secure step."]]),
    breadcrumbLd([["Home", "/"], ["Bhopal", "/locations/bhopal/"]])],
};

pages["about"] = {
  title: "About AutoGrow Media | Instagram Autopilot",
  updated: updatedToday,
  description: "AutoGrow Media is a Jabalpur-based service that creates and posts daily Instagram reels for local businesses across India.",
  current: "about",
  priority: "0.6",
  body: `<article class="page"><span class="eyebrow">About</span>
<h1>About AutoGrow Media</h1>
<p class="lead">We make and post 2 Instagram reels every day for local businesses, so the business owner does not have to.</p>
<h2>What we do</h2>
<p>Our Instagram Autopilot service creates and posts two reels a day, up to 60 reels in a monthly cycle, for Rs 2,999 per month. It is built for businesses that want a consistently active Instagram but do not have the time to shoot, edit and post every day.</p>
<h2>How we work</h2>
<ul>
<li>One plan, one price, no contract and no auto-charge on a saved card.</li>
<li>Your account stays yours: we never ask for your Instagram password, and you can see every reel on your own profile.</li>
<li>Your material or ours: reels are built from your photos and clips where you have them, and from our own visuals where you do not.</li>
<li>No invented numbers: we do not put fake reviews, fake follower counts or income claims in your reels.</li>
</ul>
<h2>Publisher information</h2>
<p>AutoGrow Media is a service of ${publisher.legalName}, Jabalpur.</p>
<p><strong>Address:</strong> ${publisher.address}<br>
<strong>Enquiries:</strong> <a href="/contact/">Use our contact form</a></p>
<h2>Our approach to results</h2>
<p>We focus on consistency and honest expectations. Daily posting gives a business more chances to be discovered, but results vary and we do not guarantee followers, views, sales or income. Anyone who does is guessing.</p>
<p>Read <a href="/case-studies/">what we have delivered</a> or the <a href="/blog/">AutoGrow Media blog</a> for practical Instagram guidance for local businesses.</p>
</article>`,
  jsonLd: [organizationLd, breadcrumbLd([["Home", "/"], ["About", "/about/"]])],
};

pages["contact"] = {
  title: "Contact AutoGrow Media | Instagram Autopilot",
  updated: updatedToday,
  description: "Questions about the Rs 2,999 Instagram Autopilot plan, setup or your existing service? Send us a message through our enquiry form.",
  priority: "0.4",
  body: `<section class="page" aria-labelledby="contact-heading"><span class="eyebrow">Contact</span>
<h1 id="contact-heading">Contact AutoGrow Media</h1>
<p class="lead">Have a question about the plan, setup, or your existing service? Send us a message.</p>
<div class="note-box"><p>Use your name and a reply email address so we can get back to you. Please do not include passwords or payment details.</p></div>
<p><a class="btn" style="color:#fff" href="https://docs.google.com/forms/d/e/1FAIpQLSew5XXSKa6iRnOz9CNPbItINbSfRbctCEsksFqSD00xFDw91w/viewform">Open enquiry form</a></p>
<p><a href="/privacy/">Privacy policy</a></p></section>`,
  jsonLd: [organizationLd, breadcrumbLd([["Home", "/"], ["Contact", "/contact/"]])],
};

// ---------- industry pages ----------
const industryPage = (niche, path, body, ...extraLd) => ({ current: "automation", priority: "0.7", updated: updatedToday, body, jsonLd: [organizationLd, serviceLd(`Instagram automation for ${niche}`, `AutoGrow Media makes and posts 2 Instagram reels a day for ${niche}, up to 60 reels a month, made from the material you already have.`, path), ...extraLd] });

pages["industries/coaching-institutes"] = {
  title: "Instagram Automation for Coaching Institutes | AutoGrow",
  description: "Two Instagram reels a day for your coaching institute, made and posted for you. Rs 2,999 a month, up to 60 reels, no shooting or editing from your side.",
  ...industryPage("coaching institutes", "/industries/coaching-institutes/", `<span class="eyebrow">Coaching institutes</span>
<h1>Instagram automation for coaching institutes</h1>
<p class="lead">Two Instagram reels a day, made and posted for your institute. Rs 2,999 a month, up to 60 reels, no shooting or editing from your side.</p>
<h2>What a coaching institute's page has to do</h2>
<p>Parents and students look at the page before they call, and what they are checking is simple: is this institute active, who teaches here, and what does a batch actually look like. A page that goes quiet after admissions reads as a batch that did not fill, even when the teaching has not changed at all.</p>
<h2>What we make for coaching institutes</h2>
<ul>
<li>Batch start dates, timings and the subjects covered</li>
<li>Faculty introductions: who teaches what, and for how long</li>
<li>Course structure, test series and how doubts are handled</li>
<li>Admission steps: what a parent needs to bring and when</li>
<li>The questions parents ask most, answered in 30 seconds</li>
<li>Classroom, lab and library photos if you have them</li>
<li>Results-day posts that name the exam and the batch, without promising outcomes</li>
</ul>
<h2>What we delivered for a coaching institute</h2>
<p>A Pune institute teaching classes 5 to 12 across CBSE, State board, JEE, NEET and MHT-CET batches ran a full 60-reel cycle with us: 2 reels a day, posted at 12 PM and 7 PM from 27 November 2026. Their account had posters and photos but no reels, so the reels were built from their own posters, logo and staff photos. When they wanted the contact number on the end card changed, we changed it mid-cycle.</p>
<p>That is what we can show: the delivery, the schedule and the material it was built from. We are not going to show it as proof of admissions, because we do not have their enquiry numbers and will not invent them.</p>
<h2>How it runs</h2>
<ol class="steps">
<li>You pay for the month on the secure payment page.</li>
<li>You fill one onboarding form: batches, faculty, subjects, area, language, and any photos or clips you have.</li>
<li>We connect your Instagram through a secure step; you never share your password in chat.</li>
<li>Reels go out at 12 PM and 7 PM, and you can ask for topic or style changes any time.</li>
</ol>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, up to 60 reels, posted at 12 PM and 7 PM. No joining fee, no contract, no auto-charge on a saved card. One plan covers one institute and one Instagram account.</p>
<h2>What we do not do</h2>
<ul>
<li>We do not promise admissions, ranks or selections, and we do not write "100% result" claims.</li>
<li>We do not reply to comments or DMs for you, and we do not run paid ads.</li>
<li>We do not put up a topper's photo or a fee claim we cannot trace to something you gave us.</li>
</ul>
${ctaBlock("Start your institute's reels this week")}
${faqHtml([
  ["Can you post admission alerts on time?", "Yes. Tell us the dates when you onboard and the reels are scheduled around them. Short-notice changes are fine as long as they reach us before that day's posting."],
  ["Do we need to shoot anything?", "No. Most institutes start from posters, logo, staff photos and a few classroom pictures. If you have clips from events or lectures, we will use those too."],
  ["Can the reels be in Hindi?", "Yes. Hindi, English or a mix, whichever your students and parents actually speak. You choose during onboarding."],
  ["We have two branches. Is that one plan?", "One plan covers one business and one Instagram account. A second branch with its own account is a separate arrangement, quoted separately."],
])}`,
    faqLd([
      ["Can you post admission alerts on time?", "Yes. Tell us the dates when you onboard and the reels are scheduled around them. Short-notice changes are fine as long as they reach us before that day's posting."],
      ["Do we need to shoot anything?", "No. Most institutes start from posters, logo, staff photos and a few classroom pictures. If you have clips from events or lectures, we will use those too."],
      ["Can the reels be in Hindi?", "Yes. Hindi, English or a mix, whichever your students and parents actually speak. You choose during onboarding."],
      ["We have two branches. Is that one plan?", "One plan covers one business and one Instagram account. A second branch with its own account is a separate arrangement, quoted separately."],
    ]),
    breadcrumbLd([["Home", "/"], ["Coaching institutes", "/industries/coaching-institutes/"]])),
};

pages["industries/preschools"] = {
  title: "Instagram Automation for Preschools | AutoGrow Media",
  description: "Two Instagram reels a day for your preschool, made and posted for you. Rs 2,999 a month, up to 60 reels, built from the photos and videos you already have.",
  ...industryPage("preschools", "/industries/preschools/", `<span class="eyebrow">Preschools</span>
<h1>Instagram automation for preschools</h1>
<p class="lead">Two Instagram reels a day, made and posted for your preschool. Rs 2,999 a month, up to 60 reels, no shooting or editing from your side.</p>
<h2>What a parent is looking for</h2>
<p>A parent deciding on a preschool is not shopping for the cheapest fee. They are trying to picture their child's day: who will be with them, what the room looks like, what happens between drop-off and pickup, and whether the place feels calm. Instagram is usually where that picture gets formed, long before the first phone call.</p>
<h2>What we make for preschools</h2>
<ul>
<li>Activity days, festivals and events, from your own footage</li>
<li>Teachers and staff introductions, with their roles</li>
<li>The daily routine: drop-off, snacks, nap, pickup</li>
<li>Admission steps, documents and the age groups you take</li>
<li>The questions parents ask most, answered in 30 seconds</li>
<li>Classroom and play-area photos that show the space honestly</li>
</ul>
<h2>What we delivered for a preschool</h2>
<p>A preschool in Haridwar, part of a national preschool chain, ran a 60-reel cycle with us: reels of 30 to 38 seconds, 40 in Hindi and 20 in English, posted at 12 PM and 7 PM from 1 December 2026. Everything was built from the school's own event and festival footage.</p>
<p>We left out the school claims that could not be backed up, such as "best preschool in the city" and free-admission lines. A parent can tell the difference between a school that shows its day and one that repeats a slogan, and the second kind is what gets scrolled past.</p>
<h2>How it runs</h2>
<ol class="steps">
<li>You pay for the month on the secure payment page.</li>
<li>You fill one onboarding form: age groups, timings, staff, language, and the photos or clips you are happy to use.</li>
<li>We connect your Instagram through a secure step; you never share your password in chat.</li>
<li>Reels go out at 12 PM and 7 PM, and you can ask for topic or style changes any time.</li>
</ol>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, up to 60 reels, posted at 12 PM and 7 PM. No joining fee, no contract, no auto-charge on a saved card.</p>
<h2>What we do not do</h2>
<ul>
<li>We do not publish footage of children unless the school has confirmed it may be used. The school sends what it is cleared to send.</li>
<li>We do not write "best preschool" or free-admission claims, and we do not promise admissions.</li>
<li>We do not reply to comments or DMs for you, and we do not run paid ads.</li>
</ul>
${ctaBlock("Start your preschool's reels this week")}
${faqHtml([
  ["Can we use photos of children?", "Only what your school has cleared for public use. You send the material and confirm it is allowed, and we build the reels from that. If you would rather not show faces at all, we can work with activities, classrooms and staff."],
  ["The reels are 30 seconds. Is that enough?", "Yes. A reel that shows one thing clearly, a routine, a teacher, an activity, works better than a long video nobody finishes."],
  ["Can we change the tone after the first few reels?", "Yes. Ask any time and we adjust topics and style for the rest of the cycle."],
  ["Do you handle admissions enquiries?", "No. We make and post the reels. Enquiries that come in are yours to answer."],
])}`,
    faqLd([
      ["Can we use photos of children?", "Only what your school has cleared for public use. You send the material and confirm it is allowed, and we build the reels from that."],
      ["The reels are 30 seconds. Is that enough?", "Yes. A reel that shows one thing clearly, a routine, a teacher, an activity, works better than a long video nobody finishes."],
      ["Can we change the tone after the first few reels?", "Yes. Ask any time and we adjust topics and style for the rest of the cycle."],
      ["Do you handle admissions enquiries?", "No. We make and post the reels. Enquiries that come in are yours to answer."],
    ]),
    breadcrumbLd([["Home", "/"], ["Preschools", "/industries/preschools/"]])),
};

pages["industries/construction-and-interiors"] = {
  title: "Construction & Interiors Instagram Automation | AutoGrow",
  description: "Two Instagram reels a day for your construction or interior business, made from your own site clips and photos. Rs 2,999 a month, up to 60 reels.",
  ...industryPage("construction and interior businesses", "/industries/construction-and-interiors/", `<span class="eyebrow">Construction and interiors</span>
<h1>Instagram automation for construction and interior businesses</h1>
<p class="lead">Two Instagram reels a day, made and posted for your construction or interior business. Rs 2,999 a month, up to 60 reels, built from the clips and photos you already take on site.</p>
<h2>The work is visible. The page is not.</h2>
<p>Construction and interior work is the easiest thing in the world to show and the hardest to keep posting. Site photos pile up in a phone, the finished flat gets photographed for the client and never for the page, and the account ends up with one post from last Diwali. Meanwhile the customer comparing three contractors is looking at exactly that page.</p>
<h2>What we make for construction and interior businesses</h2>
<ul>
<li>Finished work: rooms, kitchens, facades, shops, before and after</li>
<li>Work in progress: site stages, materials, finishing details</li>
<li>How you work: who runs the site, how a quote is prepared, what a timeline looks like</li>
<li>Service area and the kind of projects you take</li>
<li>The questions customers ask most, answered in 30 seconds</li>
<li>Short walkthroughs cut from your own site clips</li>
</ul>
<h2>What we delivered for a construction and interior business</h2>
<p>A Patna construction and interior business ran a 60-reel cycle with us: 35-second reels with voice-over in Hindi and Indian-accent English, 2 a day, posted at 12 PM and 7 PM from 28 November 2026. The reels were built entirely from the client's own project clips and site photos.</p>
<p>We did not put project values or "cheapest in the city" claims on those reels, because neither can be checked. What the reels show is the work itself, which is what a customer is actually trying to judge.</p>
<h2>How it runs</h2>
<ol class="steps">
<li>You pay for the month on the secure payment page.</li>
<li>You fill one onboarding form and send site clips and photos, or give us access to a folder you already keep them in.</li>
<li>We connect your Instagram through a secure step; you never share your password in chat.</li>
<li>Reels go out at 12 PM and 7 PM, and you can ask for topic or style changes any time.</li>
</ol>
<h2>What it costs</h2>
<p>Rs 2,999 per month for one business, up to 60 reels, posted at 12 PM and 7 PM. No joining fee, no contract, no auto-charge on a saved card. One plan covers one business and one Instagram account.</p>
<h2>What we do not do</h2>
<ul>
<li>We do not invent project costs, completion times or client names.</li>
<li>We do not use another company's site footage; everything comes from your own material.</li>
<li>We do not reply to comments or DMs for you, and we do not run paid ads.</li>
</ul>
${ctaBlock("Start your site's reels this week")}
${faqHtml([
  ["We do not have good photos. Can we still start?", "Yes. Phone photos and short clips are enough, and most of our best reels come from ordinary site shots. If you have almost nothing, we can start with our own visuals in your colours while you collect a few clips."],
  ["Can the voice-over be in Hindi?", "Yes. Hindi, English with an Indian accent, or a mix, whichever your customers speak. You choose during onboarding."],
  ["How many clips do we need to send?", "Enough to cover the topics you want for the month. Most clients send a batch at the start and top it up when a project finishes."],
  ["Can you show the same project more than once?", "Yes, in different ways: the finished room, a detail, the making of it. The same work can carry several reels without repeating itself."],
])}`,
    faqLd([
      ["We do not have good photos. Can we still start?", "Yes. Phone photos and short clips are enough, and most of our best reels come from ordinary site shots."],
      ["Can the voice-over be in Hindi?", "Yes. Hindi, English with an Indian accent, or a mix, whichever your customers speak. You choose during onboarding."],
      ["How many clips do we need to send?", "Enough to cover the topics you want for the month. Most clients send a batch at the start and top it up when a project finishes."],
      ["Can you show the same project more than once?", "Yes, in different ways: the finished room, a detail, the making of it."],
    ]),
    breadcrumbLd([["Home", "/"], ["Construction and interiors", "/industries/construction-and-interiors/"]])),
};

const legal = {
  terms: {
    title: "Terms of Service | AutoGrow Media",
    description: "Terms for using AutoGrow Media Instagram Autopilot: service scope, account access, payments, cancellation and results.",
    heading: "Terms of Service",
    body: `<p>These terms apply when you buy or use AutoGrow Media Instagram Autopilot, a service of ${publisher.legalName}, Jabalpur.</p>
<h2>The service</h2>
<p>The current plan is Rs 2,999 per month for one business. It includes creating and posting 2 Instagram reels per day, up to 60 reels in a monthly cycle, based on the business details and materials provided during onboarding.</p>
<h2>Account access</h2>
<p>We never ask for your Instagram password in chat or on this website. Account connection is completed through the secure onboarding process and the official access methods available for your account. You are responsible for keeping your account secure and for telling us if access changes.</p>
<h2>Your responsibilities</h2>
<ul><li>Provide accurate business, contact and payment details.</li><li>Make sure photos, logos and other materials you provide can legally be used in your reels.</li><li>Tell us promptly if your business details, offers or account access change.</li></ul>
<h2>Payments, cancellation and refunds</h2>
<p>Payment is collected through the payment page linked from this website, one month at a time. Cancellation and refund requests are handled under our <a href="/refund/">Refund &amp; Cancellation Policy</a>.</p>
<h2>Results</h2>
<p>Results vary. We do not guarantee followers, views, sales or income. Consistent posting creates more chances for discovery, but performance depends on your business, market, offer and audience.</p>
<h2>Acceptable use</h2>
<p>You must not use the service for unlawful, deceptive or infringing content. We may pause or refuse content that creates a legal, safety or platform-policy risk.</p>
<h2>Changes and contact</h2>
<p>We may update these terms when the service changes. The version published on this page applies from its update date. Questions can be sent to <a href="mailto:${publisher.email}">${publisher.email}</a>.</p>`,
  },
  privacy: {
    title: "Privacy Policy | AutoGrow Media",
    description: "How AutoGrow Media collects, uses and protects contact, payment, onboarding and website information.",
    heading: "Privacy Policy",
    body: `<p>AutoGrow Media is a service of ${publisher.legalName}, Jabalpur. This policy explains the information we handle when you visit this website, contact us, pay for a plan, or complete onboarding.</p>
<h2>Information we collect</h2>
<ul><li>Contact details you send us, such as your name, phone number, WhatsApp number and email address.</li><li>Business details, Instagram handle, photos, logos and other materials provided for onboarding and content creation.</li><li>Payment confirmation details shared by our payment provider. Card and bank credentials are entered with the payment provider, not stored by this website.</li><li>Basic website usage and advertising measurement data collected through tools such as Meta Pixel and Vercel Web Analytics.</li></ul>
<h2>How we use information</h2>
<p>We use information to respond to enquiries, verify payments, set up and deliver the service, create and schedule reels, provide support, prevent misuse, and understand whether our website and advertising are working.</p>
<h2>Contact form</h2>
<p>If you send us an enquiry through our contact form, we collect your name, reply email address and message. Your response is stored privately in AutoGrow Media’s business Google account and used to respond to your enquiry. Please do not include passwords or payment details.</p>
<h2>Service providers</h2>
<p>We may use payment, hosting, email, analytics, advertising and social-media providers to operate the service. They process information only as needed for their role and under their own terms and privacy policies.</p>
<h2>Retention and security</h2>
<p>We keep customer information only for as long as needed to provide the service, maintain business records, resolve disputes and meet legal obligations. We use reasonable safeguards, but no online system can be guaranteed completely secure.</p>
<h2>Your choices</h2>
<p>You can ask us to correct or delete personal information that we no longer need to retain. You can also control cookies and advertising preferences through your browser and the relevant platform settings.</p>
<h2>Contact</h2>
<p>For privacy questions, email <a href="mailto:${publisher.email}">${publisher.email}</a> or write to ${publisher.address}.</p>`,
  },
  refund: {
    title: "Refund & Cancellation Policy | AutoGrow Media",
    description: "AutoGrow Media refund and cancellation terms, including investigation of posting records and cancellation by email.",
    heading: "Refund & Cancellation",
    body: `<ul>
<li>Refunds are given only when the service was not delivered. If the reels for your plan were created and posted as scheduled, the service counts as delivered and no refund applies.</li>
<li>Every refund request is fully investigated first. We check our posting records for your account, and the refund is approved only if the investigation confirms the service was not delivered.</li>
<li>Low views, fewer followers or fewer sales are not grounds for a refund, because we never guarantee results.</li>
<li>To cancel, email us at <a href="mailto:${publisher.email}">${publisher.email}</a> anytime. Your service continues until the end of your paid month, and you are not charged again after that.</li>
<li>Approved refunds are credited back to your original payment method.</li>
</ul>
<h2>If the account connection breaks</h2>
<p>If we cannot post to your account because the connection has broken, we will tell you, help you reconnect, and extend or make good the days that were missed once posting resumes.</p>`,
  },
};
for (const [slug, page] of Object.entries(legal)) {
  pages[slug] = { title: page.title, description: page.description, priority: "0.4", body: `<article class="page"><span class="eyebrow">AutoGrow Media</span><h1>${page.heading}</h1><p class="updated">Last updated ${formatDate(today)}</p>${page.body}</article>`, jsonLd: [organizationLd, breadcrumbLd([["Home", "/"], [page.heading, `/${slug}/`]])] };
}

const defaultImage = "/images/blog/instagram-reels-daily-posting-local-business-guide.jpg";
for (const [slug, page] of Object.entries(pages)) {
  write(path.join(root, slug, "index.html"), layout({
    title: page.title,
    description: page.description,
    canonicalPath: `/${slug}/`,
    image: page.image || defaultImage,
    current: page.current || "",
    jsonLd: page.jsonLd || [organizationLd],
    body: page.body,
  }));
}

const sitemapUrls = [
  { loc: "/", lastmod: updatedToday, priority: "1.0" },
  ...Object.entries(pages).map(([slug, page]) => ({ loc: `/${slug}/`, lastmod: page.updated || today, priority: page.priority || "0.5" })),
  { loc: "/blog/", lastmod: posts[0]?.dateModified || updatedToday, priority: "0.8" },
  ...posts.map((post) => ({ loc: `/blog/${post.slug}/`, lastmod: post.dateModified, priority: "0.8" })),
];
write(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((u) => `  <url>\n    <loc>${absolute(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join("\n")}\n</urlset>\n`);
write(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

write(path.join(root, "404.html"), layout({
  title: "Page not found | AutoGrow Media",
  description: "That page does not exist. Here is what AutoGrow Media does: 2 Instagram reels a day, made and posted for your business.",
  canonicalPath: "/404.html",
  image: defaultImage,
  noindex: true,
  jsonLd: [organizationLd],
  body: `<div class="page"><span class="eyebrow">404</span><h1>That page is not here</h1><p class="lead">The link may be old or mistyped. Everything we do is here:</p><ul><li><a href="/instagram-automation/">Instagram automation for local businesses</a></li><li><a href="/reels-for-local-businesses/">Daily reels for your business</a></li><li><a href="/pricing/">Pricing: Rs 2,999 a month</a></li><li><a href="/blog/">The AutoGrow blog</a></li></ul><p><a class="btn" href="/">Go to the homepage</a></p></div>`,
}));

write(path.join(root, "vercel.json"), JSON.stringify({
  version: 2,
  trailingSlash: true,
  redirects: [
    { source: "/(.*)", has: [{ type: "host", value: "www.autogrowmedia.in" }], destination: "https://autogrowmedia.in/$1", statusCode: 301 },
  ],
  headers: [
    { source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-XSS-Protection", value: "0" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] },
    { source: "/images/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=3600, must-revalidate" }] },
  ],
}, null, 2) + "\n");

console.log(`Generated ${posts.length} blog posts, ${Object.keys(pages).length} pages, robots.txt, sitemap.xml, 404.html, vercel.json.`);
