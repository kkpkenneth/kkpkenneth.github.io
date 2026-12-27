import re
from pathlib import Path

ROOT = Path(".")
BLOG_DIR = ROOT / "travel-blog"
DEST_FILE = ROOT / "destinations.js"

# 1. Parse destinations.js to map filename -> metadata
dest_text = DEST_FILE.read_text(encoding="utf-8")
pattern = re.compile(
    r'\{\s*title:\s*"([^"]+)",\s*region:\s*"([^"]+)",\s*caption:\s*"([^"]+)",\s*image:\s*"([^"]+)",\s*link:\s*"([^"]+)"'
)

dest_map = {}
for title, region, caption, image, link in pattern.findall(dest_text):
    filename = Path(link).name  # e.g., "afghanistan.html"
    dest_map[filename] = {
        "title": title,
        "region": region,
        "caption": caption,
        "image": image,
        "link": link,
    }

TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>{title} | Travel Turtle</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><circle cx='32' cy='32' r='30' fill='%230284c7'/><circle cx='36' cy='29' r='19' fill='%234ade80'/><circle cx='39' cy='27' r='8' fill='%2314532d'/></svg>">
    <link rel="stylesheet" href="../styles.css">

    <meta property="og:title" content="{title} | Travel Turtle">
    <meta property="og:description" content="{caption} — Travel Turtle archive and guide.">
    <meta property="og:image" content="https://kkpkenneth.github.io/{image}">
    <meta property="og:url" content="https://kkpkenneth.github.io/{link}">
    <meta property="og:type" content="article">
</head>
<body>

<nav class="menu">
    <div class="menu-toggle" onclick="toggleMenu()" aria-label="Toggle menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
    </div>
    <ul class="menu-list" id="menuList">
        <li><a href="../index.html">The World</a></li>
        <li><a href="../index.html?view=asia"{active_asia}>Asia</a></li>
        <li><a href="../index.html?view=europe"{active_europe}>Europe</a></li>
        <li><a href="../index.html?view=africa"{active_africa}>Africa</a></li>
        <li><a href="../index.html?view=americas"{active_americas}>Americas</a></li>
        <li><a href="../index.html?view=oceania"{active_oceania}>Oceania</a></li>
        <li><a href="antarctica.html"{active_antarctica}>Antarctica</a></li>
        <li><a href="../index.html?view=about">About</a></li>
        <li><a href="../games.html">Games</a></li>
    </ul>
</nav>

<div class="notice">
    <p><a href="https://www.instagram.com/travelturtlebongbong/" target="_blank">Follow me on Instagram!</a><span class="closebtn" onclick="this.parentElement.parentElement.style.display='none';">&times;</span></p>
</div>
<div class="notice2">
    <p><a href="#support">Support my journey with your donation.</a><span class="closebtn" onclick="this.parentElement.parentElement.style.display='none';">&times;</span></p>
</div>

<header class="hero" id="heroBanner" style="background-image: url('../{image}');">
    <div class="txt-box cover-text">
        <h1 id="heroTitle">{title}</h1>
        <p id="heroCaption">{caption}</p>
    </div>
</header>

<main id="article-start" class="main-content">
    {article_html}
</main>

<section class="archive-nav">
    <h3>Explore the Archive</h3>
    <div class="btn-container">
        <a href="../index.html?view=asia" class="archive-btn">Asia</a>
        <a href="../index.html?view=europe" class="archive-btn">Europe</a>
        <a href="../index.html?view=africa" class="archive-btn">Africa</a>
        <a href="../index.html?view=americas" class="archive-btn">Americas</a>
        <a href="../index.html?view=oceania" class="archive-btn">Oceania</a>
        <a href="../index.html" class="archive-btn">All Countries</a>
    </div>
</section>

<section class="gallery-sec" id="gWrap">
    <h2>{title} Archive</h2>
    <div class="slider" id="sld">
        <button class="nav-btn" style="left:0" onclick="move(-1)" aria-label="Previous photo">&#10094;</button>
        <button class="nav-btn" style="right:0" onclick="move(1)" aria-label="Next photo">&#10095;</button>
    </div>
    <div class="slide-caption" id="slideCaption">
        <div class="caption-header">
            <span class="caption-title" id="captionTitle"></span>
            <span class="caption-count" id="captionCount"></span>
        </div>
        <p class="caption-facts" id="captionFacts"></p>
    </div>
</section>

<footer id="support">
    <p>Support the journey</p>
    <a href="https://payme.hsbc/yourmoneymymoney"><img src="../Images/qr.jpg" height="120" alt="PayMe"></a>
    <a href="https://www.paypal.com/paypalme/kkpkenneth" target="_blank"><img src="../Images/paypal.png" height="120" style="margin-left:10px;" alt="PayPal"></a>
    <div class="legal">
        <a href="../index.html?view=about">About</a>
        <a href="../privacy.html">Privacy Policy</a>
        <a href="../terms.html">Terms</a>
        <a href="../contact.html">Contact</a>
    </div>
    <p style="margin-top:20px; font-size:10px;">Copyright &copy; 2026 Travel Turtle. All rights reserved.</p>
</footer>

<script src="../destinations.js"></script>
<script>
    const COUNTRY_NAME = "{title}";
    const PHOTO_FOLDER = "{folder_slug}";

    {captions_block}

    let idx = 0;
    let imgList = [];
    let slideInterval;

    function toggleMenu() {{
        document.getElementById('menuList').classList.toggle('active');
    }}

    function loadHeroFromShared() {{
        if (typeof destinations === "undefined") return;
        const entry = destinations.find(
            d => d.title.toLowerCase() === COUNTRY_NAME.toLowerCase()
        );
        if (!entry) return;

        document.getElementById('heroTitle').textContent = entry.title;
        if (entry.caption) {{
            document.getElementById('heroCaption').textContent = entry.caption;
        }}
        if (entry.image) {{
            document.getElementById('heroBanner').style.backgroundImage = `url('../${{entry.image}}')`;
        }}
    }}

    function checkImage(src) {{
        return new Promise(resolve => {{
            const img = new Image();
            img.onload = () => resolve(src);
            img.onerror = () => resolve(null);
            img.src = src;
        }});
    }}

    function updateCaption(i) {{
        const item = imgList[i];
        const info = PHOTO_CAPTIONS[item.num];
        document.getElementById('captionCount').textContent = `${{i + 1}} / ${{imgList.length}}`;
        document.getElementById('captionTitle').textContent = info
            ? info.title
            : `${{COUNTRY_NAME}} — Photo ${{item.num}}`;
        document.getElementById('captionFacts').textContent = info ? info.facts : "";
    }}

    async function loadGallery() {{
        const lower = PHOTO_FOLDER.toLowerCase();
        const capped = COUNTRY_NAME.charAt(0).toUpperCase() + COUNTRY_NAME.slice(1);
        const folder = `travel-photos/more/${{lower}}/`;
        const sld = document.getElementById('sld');

        for (let i = 1; i <= 50; i++) {{
            const found = await checkImage(`${{folder}}${{lower}}${{i}}.jpg`)
                       || await checkImage(`${{folder}}${{capped}}${{i}}.jpg`);
            if (found) {{
                imgList.push({{ src: found, num: i }});
            }} else if (i > 3) {{
                break;
            }}
        }}

        if (imgList.length > 0) {{
            imgList.forEach((item, i) => {{
                const im = document.createElement('img');
                im.src = item.src;
                im.alt = PHOTO_CAPTIONS[item.num]?.title || `${{COUNTRY_NAME}} photo ${{item.num}}`;
                im.className = 'slide' + (i === 0 ? ' active' : '');
                sld.appendChild(im);
            }});
            updateCaption(0);
            startTimer();
        }} else {{
            document.getElementById('gWrap').style.display = 'none';
        }}
    }}

    function move(n) {{
        const slides = document.querySelectorAll('.slide');
        if (slides.length < 2) return;
        slides[idx].classList.remove('active');
        idx = (idx + n + slides.length) % slides.length;
        slides[idx].classList.add('active');
        updateCaption(idx);
        clearInterval(slideInterval);
        startTimer();
    }}

    function startTimer() {{
        slideInterval = setInterval(() => move(1), 5000);
    }}

    window.addEventListener('load', () => {{
        loadHeroFromShared();
        loadGallery();
    }});
</script>
</body>
</html>
"""

updated = 0
skipped = []

for html_file in sorted(BLOG_DIR.glob("*.html")):
    meta = dest_map.get(html_file.name)
    if not meta:
        skipped.append(html_file.name)
        continue

    raw = html_file.read_text(encoding="utf-8")

    # Extract <article>...</article>
    art_match = re.search(r"(<article>[\s\S]*?</article>)", raw, re.IGNORECASE)
    if not art_match:
        skipped.append(f"{html_file.name} (no <article> tag)")
        continue
    article_html = art_match.group(1)

    # Upgrade legacy inline heading/subtitle styles to CSS classes
    article_html = re.sub(
        r'<h2\s+style="[^"]*">', '<h2 class="article-lead">', article_html
    )
    article_html = re.sub(
        r'<p\s+style="font-style:\s*italic;[^"]*">', '<p class="article-sub">', article_html
    )

    # Preserve existing PHOTO_CAPTIONS if present
    cap_match = re.search(r"(const PHOTO_CAPTIONS = \{[\s\S]*?\};)", raw)
    captions_block = cap_match.group(1) if cap_match else "const PHOTO_CAPTIONS = {};"

    region = meta["region"].lower()
    output = TEMPLATE.format(
        title=meta["title"],
        caption=meta["caption"],
        image=meta["image"],
        link=meta["link"],
        folder_slug=html_file.stem,  # e.g., "antiguaandbarbuda"
        article_html=article_html,
        captions_block=captions_block,
        active_asia=' class="active"' if region == "asia" else "",
        active_europe=' class="active"' if region == "europe" else "",
        active_africa=' class="active"' if region == "africa" else "",
        active_americas=' class="active"' if region == "americas" else "",
        active_oceania=' class="active"' if region == "oceania" else "",
        active_antarctica=' class="active"' if region == "antarctica" else "",
    )

    html_file.write_text(output, encoding="utf-8")
    updated += 1

print(f"Updated {updated} blog pages.")
if skipped:
    print("Skipped:", ", ".join(skipped))
