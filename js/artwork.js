/* ==========================================================================
   Interwoven — Handcrafted Taiwanese Architectural Scenes & Storybook Art
   - Layered perspective, warm daylight/dusk lighting, Taiwan street details
   - Clean 1.75px editorial stroke icons (zero emojis)
   - Automatic drop-in support for assets/logo.png, assets/characters/*.png,
     and assets/backgrounds/*.png
   ========================================================================== */

window.Interwoven = window.Interwoven || {};

window.Interwoven.Icons = {
  svg(name, size = 15) {
    const p = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    switch (name) {
      case "volume":
        return `<svg ${p}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>`;
      case "slow":
        return `<svg ${p}><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`;
      case "bookmark":
        return `<svg ${p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
      case "bookmarkFilled":
        return `<svg ${p} fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
      case "cards":
        return `<svg ${p}><rect x="3" y="5" width="14" height="14" rx="1.5"/><path d="M21 9v10a1.5 1.5 0 0 1-1.5 1.5H9"/></svg>`;
      case "pin":
        return `<svg ${p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
      case "bag":
        return `<svg ${p}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
      case "log":
        return `<svg ${p}><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h10"/></svg>`;
      case "menu":
        return `<svg ${p}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="15" y2="17"/></svg>`;
      case "arrowLeft":
        return `<svg ${p}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`;
      case "arrowRight":
        return `<svg ${p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
      case "check":
        return `<svg ${p}><polyline points="20 6 9 17 4 12"/></svg>`;
      case "close":
        return `<svg ${p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
      case "refresh":
        return `<svg ${p}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`;
      case "upload":
        return `<svg ${p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`;
      case "headphones":
        return `<svg ${p}><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
      case "eye":
        return `<svg ${p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
      case "moon":
        return `<svg ${p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
      case "sun":
        return `<svg ${p}><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.07" y2="4.93"/></svg>`;
      default:
        return `<svg ${p}><circle cx="12" cy="12" r="4"/></svg>`;
    }
  }
};

window.Interwoven.Artwork = (function () {
  const STORAGE_KEY = "interwoven_custom_art_v2";
  let customUploads = {};
  const detectedFiles = {};

  function assetBase() {
    return window.INTERWOVEN_BASE || "";
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) customUploads = JSON.parse(saved);
  } catch (e) {
    customUploads = {};
  }

  function saveUploads() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customUploads));
    } catch (e) {}
  }

  function setCustomAsset(key, dataUrl) {
    customUploads[key] = dataUrl;
    saveUploads();
  }

  function resetCustomAsset(key) {
    delete customUploads[key];
    saveUploads();
  }

  function hasCustomAsset(key) {
    return Boolean(customUploads[key] || detectedFiles[key]);
  }

  function getArtProgress() {
    const charIds = Object.keys(window.Interwoven.CHARACTERS || {});
    const total = 1 + charIds.length;
    let ready = hasCustomAsset("brand:logo") ? 1 : 0;
    charIds.forEach((id) => {
      if (hasCustomAsset(`char:${id}`)) ready += 1;
    });
    return { ready, total };
  }

  function isAllArtReady() {
    const { ready, total } = getArtProgress();
    return total > 1 && ready >= total;
  }

  function probeDropInAssets(onFound) {
    const base = assetBase();
    ["png", "svg", "webp"].forEach((ext) => {
      const img = new Image();
      const url = `${base}assets/logo.${ext}`;
      img.onload = () => {
        if (!detectedFiles["brand:logo"]) {
          detectedFiles["brand:logo"] = url;
          if (onFound) onFound();
        }
      };
      img.src = url;
    });

    const charIds = Object.keys(window.Interwoven.CHARACTERS || {});
    const locIds = (window.Interwoven.LOCATIONS || []).map((l) => l.id);
    ["png", "webp", "jpg"].forEach((ext) => {
      charIds.forEach((id) => {
        const img = new Image();
        const url = `${base}assets/characters/${id}.${ext}`;
        img.onload = () => {
          if (!detectedFiles[`char:${id}`]) {
            detectedFiles[`char:${id}`] = url;
            if (onFound) onFound();
          }
        };
        img.src = url;
      });
      locIds.forEach((id) => {
        const img = new Image();
        const url = `${base}assets/backgrounds/${id}.${ext}?v=13`;
        img.onload = () => {
          if (!detectedFiles[`bg:${id}`]) {
            detectedFiles[`bg:${id}`] = url;
            if (onFound) onFound();
          }
        };
        img.src = url;
      });
    });
  }

  function getLogoMarkup() {
    const customUrl = customUploads["brand:logo"] || detectedFiles["brand:logo"];
    if (customUrl) {
      return `<img class="brand-logo-img" src="${customUrl}" alt="Interwoven" />`;
    }
    // Minimal stamped seal placeholder until user drops assets/logo.png
    return `
      <span class="brand-seal" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 11.5C9 7.5 14 7.5 16 11.5C18 15.5 23 15.5 27 11.5" stroke="#FAF6EE" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M5 20.5C9 16.5 14 16.5 16 20.5C18 24.5 23 24.5 27 20.5" stroke="#FAF6EE" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M11.5 5C7.5 9 7.5 14 11.5 16C15.5 18 15.5 23 11.5 27" stroke="#E8C98F" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M20.5 5C16.5 9 16.5 14 20.5 16C24.5 18 24.5 23 20.5 27" stroke="#E8C98F" stroke-width="1.9" stroke-linecap="round"/>
        </svg>
      </span>`;
  }

  function getCharacterMarkup(charId, mood = "helpful") {
    const customUrl = customUploads[`char:${charId}`] || detectedFiles[`char:${charId}`];
    if (customUrl) {
      const charInfo = window.Interwoven.CHARACTERS[charId];
      const alt = charInfo ? charInfo.nameZh : charId;
      return `<img src="${customUrl}" alt="${alt}" />`;
    }
    return renderCharacterSVG(charId, mood);
  }

  function getBackgroundMarkup(locationId) {
    const customUrl = detectedFiles[`bg:${locationId}`];
    if (customUrl) {
      return `<img src="${customUrl}" alt="${locationId}" />`;
    }
    const defaultJpg = `${assetBase()}assets/backgrounds/${locationId}.jpg?v=13`;
    return `<img src="${defaultJpg}" alt="${locationId}" onerror="this.style.display='none'" />`;
  }

  // =========================================================================
  // Rich Illustrated First-Person Taiwan Rooms (Warm Indie Storybook Aesthetic)
  // =========================================================================
  function renderLocationSVG(locationId) {
    switch (locationId) {
      case "police_station":
        return `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="polWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ebe7dc"/>
              <stop offset="68%" stop-color="#ded8c8"/>
              <stop offset="100%" stop-color="#cfc8b6"/>
            </linearGradient>
            <linearGradient id="polSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#9dc0d1"/>
              <stop offset="100%" stop-color="#dfdfd3"/>
            </linearGradient>
            <linearGradient id="polSun" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff4d2" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#fff4d2" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="polWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8b6241"/>
              <stop offset="12%" stop-color="#765033"/>
              <stop offset="100%" stop-color="#472e1b"/>
            </linearGradient>
          </defs>
          <!-- Warm sunlit plaster wall + subtle wainscot -->
          <rect width="1280" height="720" fill="url(#polWall)"/>
          <rect x="0" y="310" width="1280" height="175" fill="#d3cbb8"/>
          <line x1="0" y1="310" x2="1280" y2="310" stroke="#9e9682" stroke-width="3"/>
          <rect x="0" y="0" width="1280" height="22" fill="#23384d"/>

          <!-- Left Street Window overlooking Taipei neighborhood & banyan trees -->
          <g>
            <rect x="52" y="88" width="308" height="278" fill="#32414e"/>
            <rect x="64" y="100" width="284" height="254" fill="url(#polSky)"/>
            <!-- Distant Taipei apartment blocks with tiled facades -->
            <rect x="74" y="156" width="76" height="198" fill="#a8b5bd"/>
            <rect x="160" y="132" width="90" height="222" fill="#95a4ae"/>
            <rect x="260" y="170" width="80" height="184" fill="#b4bec4"/>
            <!-- Small apartment window grid -->
            <g fill="#e6ecf0" opacity="0.65">
              <rect x="86" y="174" width="16" height="20"/><rect x="114" y="174" width="16" height="20"/>
              <rect x="86" y="210" width="16" height="20"/><rect x="114" y="210" width="16" height="20"/>
              <rect x="176" y="152" width="18" height="22"/><rect x="210" y="152" width="18" height="22"/>
              <rect x="176" y="190" width="18" height="22"/><rect x="210" y="190" width="18" height="22"/>
            </g>
            <!-- Banyan foliage silhouette outside -->
            <circle cx="96" cy="316" r="44" fill="#5e7c64"/>
            <circle cx="144" cy="328" r="38" fill="#4f6d55"/>
            <circle cx="308" cy="322" r="42" fill="#58755d"/>
            <!-- Window mullions + venetian blind top -->
            <rect x="64" y="100" width="284" height="28" fill="#ece6d8" opacity="0.9"/>
            <line x1="64" y1="110" x2="348" y2="110" stroke="#c8bfa9" stroke-width="1.5"/>
            <line x1="64" y1="120" x2="348" y2="120" stroke="#c8bfa9" stroke-width="1.5"/>
            <line x1="206" y1="100" x2="206" y2="354" stroke="#32414e" stroke-width="8"/>
            <line x1="64" y1="234" x2="348" y2="234" stroke="#32414e" stroke-width="8"/>
            <!-- Diagonal sunlit beam across wall -->
            <polygon points="64,100 348,100 540,480 210,480" fill="url(#polSun)"/>
          </g>

          <!-- Wooden Framed Taiwan Police Station Plaque -->
          <g>
            <rect x="444" y="66" width="392" height="86" rx="4" fill="#1b3047" stroke="#c29c53" stroke-width="3"/>
            <rect x="452" y="74" width="376" height="70" rx="2" fill="none" stroke="#c29c53" stroke-width="1" opacity="0.55"/>
            <circle cx="496" cy="109" r="21" fill="#a83b29" stroke="#e3c072" stroke-width="1.5"/>
            <path d="M484 114 Q496 95 508 114 L496 108 Z" fill="#f2d282"/>
            <text x="660" y="121" text-anchor="middle" fill="#faf6ee" font-family="'Noto Serif TC', serif" font-size="36" font-weight="700" letter-spacing="12">派出所</text>
          </g>

          <!-- Right Community Corkboard with Pinned Flyers & 1955 Poster -->
          <g>
            <rect x="904" y="92" width="312" height="248" rx="4" fill="#6b4b2e"/>
            <rect x="916" y="104" width="288" height="224" fill="#ba9166"/>
            <!-- Subtle cork grain dots -->
            <g fill="#9e744b" opacity="0.45">
              <circle cx="940" cy="120" r="2"/><circle cx="1180" cy="140" r="2"/><circle cx="1050" cy="115" r="1.5"/><circle cx="1165" cy="308" r="2"/>
            </g>
            <!-- Pinned paper notes (slightly tilted for handmade feel) -->
            <g transform="rotate(-1.8 986 156)">
              <rect x="934" y="120" width="110" height="78" fill="#fbf8f1" stroke="#d1c8b8" stroke-width="1"/>
              <line x1="946" y1="140" x2="1030" y2="140" stroke="#a69d8e" stroke-width="2.5"/>
              <line x1="946" y1="154" x2="1020" y2="154" stroke="#c7bfb0" stroke-width="2"/>
              <line x1="946" y1="168" x2="1004" y2="168" stroke="#c7bfb0" stroke-width="2"/>
              <circle cx="989" cy="126" r="4" fill="#b8432e"/>
            </g>
            <g transform="rotate(2.2 1126 154)">
              <rect x="1068" y="118" width="116" height="72" fill="#f7ebd2" stroke="#d5c299" stroke-width="1"/>
              <line x1="1082" y1="140" x2="1170" y2="140" stroke="#9e7e46" stroke-width="2.5"/>
              <line x1="1082" y1="156" x2="1156" y2="156" stroke="#bfa470" stroke-width="2"/>
              <circle cx="1126" cy="124" r="4" fill="#266459"/>
            </g>
            <!-- 1955 Multilingual Hotline Poster -->
            <rect x="938" y="214" width="244" height="94" fill="#e5f0ec" stroke="#266459" stroke-width="2"/>
            <rect x="938" y="214" width="244" height="22" fill="#266459"/>
            <text x="1060" y="229" text-anchor="middle" fill="#faf6ee" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600">24H MULTILINGUAL HELPLINE</text>
            <text x="1060" y="276" text-anchor="middle" fill="#1e4e45" font-family="'Noto Sans TC', sans-serif" font-size="25" font-weight="800">1955 諮詢專線</text>
            <circle cx="950" cy="224" r="3.5" fill="#e8c98f"/>
            <circle cx="1170" cy="224" r="3.5" fill="#e8c98f"/>
          </g>

          <!-- First-Person Wooden Duty Counter with Desk Props -->
          <rect x="0" y="472" width="1280" height="22" fill="#a87c55"/>
          <line x1="0" y1="472" x2="1280" y2="472" stroke="#c9a07a" stroke-width="2"/>
          <rect x="0" y="494" width="1280" height="226" fill="url(#polWood)"/>
          <!-- Subtle wood grain lines -->
          <line x1="0" y1="530" x2="1280" y2="530" stroke="#3c2514" stroke-width="1" opacity="0.28"/>
          <line x1="0" y1="585" x2="1280" y2="585" stroke="#3c2514" stroke-width="1" opacity="0.22"/>
          <!-- Brass Desk Plaque -->
          <rect x="116" y="440" width="186" height="36" rx="3" fill="#1b3047" stroke="#c29c53" stroke-width="2"/>
          <text x="209" y="464" text-anchor="middle" fill="#f2d282" font-family="'Noto Serif TC', serif" font-size="17" font-weight="700" letter-spacing="3">值班台・服務處</text>
          <!-- Report Clipboard & Red Ink Stamp Pad (印泥) -->
          <g>
            <rect x="984" y="424" width="144" height="54" rx="3" fill="#63452c"/>
            <rect x="992" y="430" width="128" height="44" fill="#fbf8f1"/>
            <line x1="1006" y1="444" x2="1104" y2="444" stroke="#9e9588" stroke-width="2.5"/>
            <line x1="1006" y1="456" x2="1086" y2="456" stroke="#c2b9aa" stroke-width="2"/>
            <circle cx="1152" cy="462" r="14" fill="#a83b29" stroke="#2c241e" stroke-width="2"/>
            <circle cx="1152" cy="462" r="9" fill="#c94f3b"/>
          </g>
        </svg>`;

      case "train_station":
        return `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="stnWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e3e7e8"/>
              <stop offset="100%" stop-color="#c6cfd4"/>
            </linearGradient>
            <linearGradient id="stnFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#adb7bd"/>
              <stop offset="100%" stop-color="#8b969e"/>
            </linearGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#stnWall)"/>
          <!-- Taipei MRT Ribbed Architectural Ceiling -->
          <rect x="0" y="0" width="1280" height="54" fill="#233342"/>
          <g stroke="#364b5e" stroke-width="2">
            <line x1="120" y1="0" x2="180" y2="54"/><line x1="280" y1="0" x2="320" y2="54"/>
            <line x1="960" y1="0" x2="920" y2="54"/><line x1="1120" y1="0" x2="1060" y2="54"/>
          </g>
          <rect x="148" y="16" width="210" height="10" rx="2" fill="#f7f4ec" opacity="0.88"/>
          <rect x="922" y="16" width="210" height="10" rx="2" fill="#f7f4ec" opacity="0.88"/>

          <!-- Ceramic station tile lines -->
          <g stroke="#b6c0c7" stroke-width="1" opacity="0.55">
            <line x1="0" y1="160" x2="1280" y2="160"/><line x1="0" y1="240" x2="1280" y2="240"/>
            <line x1="0" y1="320" x2="1280" y2="320"/><line x1="0" y1="400" x2="1280" y2="400"/>
            <line x1="400" y1="54" x2="400" y2="475"/><line x1="880" y1="54" x2="880" y2="475"/>
          </g>

          <!-- Iconic Overhead Taipei MRT / TRA Wayfinding Signboard -->
          <g>
            <line x1="420" y1="54" x2="420" y2="72" stroke="#475969" stroke-width="6"/>
            <line x1="860" y1="54" x2="860" y2="72" stroke="#475969" stroke-width="6"/>
            <rect x="356" y="68" width="568" height="82" rx="4" fill="#182735" stroke="#4f6a82" stroke-width="2.5"/>
            <rect x="382" y="88" width="56" height="42" rx="4" fill="#1465a6"/>
            <text x="410" y="116" text-anchor="middle" fill="#fff" font-family="'IBM Plex Mono', monospace" font-size="19" font-weight="700">BL</text>
            <rect x="448" y="88" width="56" height="42" rx="4" fill="#1c7a56"/>
            <text x="476" y="116" text-anchor="middle" fill="#fff" font-family="'IBM Plex Mono', monospace" font-size="19" font-weight="700">G</text>
            <text x="712" y="119" text-anchor="middle" fill="#faf6ee" font-family="'Noto Sans TC', sans-serif" font-size="30" font-weight="700" letter-spacing="3">服務台・潭子車站</text>
          </g>

          <!-- Left Digital LED Departure Board -->
          <g>
            <rect x="52" y="164" width="318" height="196" rx="5" fill="#2c3a47" stroke="#5c6e7d" stroke-width="3"/>
            <rect x="64" y="176" width="294" height="172" rx="2" fill="#131c24"/>
            <rect x="64" y="176" width="294" height="28" fill="#1e2d3b"/>
            <text x="82" y="195" fill="#9fb5c7" font-family="'IBM Plex Mono', monospace" font-size="12" font-weight="600">TRAIN / MRT DEPARTURES</text>
            <circle cx="84" cy="232" r="7" fill="#1465a6"/>
            <text x="102" y="238" fill="#ebd088" font-family="'Noto Sans TC', sans-serif" font-size="19" font-weight="700">1 月台  北上 豐原</text>
            <circle cx="84" cy="276" r="7" fill="#1c7a56"/>
            <text x="102" y="282" fill="#82cfb0" font-family="'Noto Sans TC', sans-serif" font-size="19" font-weight="700">2 月台  南下 台中</text>
            <line x1="78" y1="302" x2="344" y2="302" stroke="#2a3a48" stroke-width="1.5"/>
            <text x="82" y="330" fill="#a2c7e3" font-family="'Noto Sans TC', sans-serif" font-size="16" font-weight="600">出口 3  公車站 / 電梯</text>
          </g>

          <!-- Right Stainless-Steel MRT Ticket Gates & Yellow Tactile Paving -->
          <g>
            <rect x="914" y="198" width="306" height="238" rx="4" fill="#eef1f2" stroke="#9aa7b0" stroke-width="3"/>
            <rect x="914" y="198" width="306" height="36" fill="#233342"/>
            <text x="1067" y="222" text-anchor="middle" fill="#faf6ee" font-family="'Noto Sans TC', sans-serif" font-size="16" font-weight="700" letter-spacing="2">悠遊卡感應閘門</text>
            <!-- Yellow tactile strip on concourse floor -->
            <rect x="1032" y="246" width="70" height="184" fill="#e5c76b" opacity="0.45"/>
            <!-- Gate pillars -->
            <rect x="942" y="262" width="66" height="164" rx="4" fill="#465664" stroke="#2c3945" stroke-width="2"/>
            <rect x="1126" y="262" width="66" height="164" rx="4" fill="#465664" stroke="#2c3945" stroke-width="2"/>
            <!-- Glowing EasyCard tap targets -->
            <circle cx="975" cy="296" r="15" fill="#1465a6" stroke="#a6d6f5" stroke-width="2.5"/>
            <circle cx="1159" cy="296" r="15" fill="#1465a6" stroke="#a6d6f5" stroke-width="2.5"/>
            <!-- Glass wing doors -->
            <polygon points="1008,334 1062,334 1054,412 1008,412" fill="#9bc7de" opacity="0.55"/>
            <polygon points="1126,334 1072,334 1080,412 1126,412" fill="#9bc7de" opacity="0.55"/>
          </g>

          <!-- Information Booth Counter + Subtle Glass Reflection -->
          <rect x="0" y="472" width="1280" height="24" fill="#9aa8b3"/>
          <line x1="0" y1="472" x2="1280" y2="472" stroke="#dce4ea" stroke-width="2"/>
          <rect x="0" y="496" width="1280" height="224" fill="#233342"/>
          <rect x="0" y="518" width="1280" height="8" fill="#1465a6"/>
          <rect x="0" y="526" width="1280" height="5" fill="#1c7a56"/>
          <!-- EasyCard Counter Pad -->
          <rect x="150" y="446" width="144" height="32" rx="4" fill="#1465a6" stroke="#d4eaf8" stroke-width="2"/>
          <text x="222" y="467" text-anchor="middle" fill="#ffffff" font-family="'Noto Sans TC', sans-serif" font-size="14.5" font-weight="700">悠遊卡感應區</text>
        </svg>`;

      case "healthcare":
        return `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="medWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f4f3ec"/>
              <stop offset="100%" stop-color="#e3e8e0"/>
            </linearGradient>
            <linearGradient id="medGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff8e0" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#fff8e0" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#medWall)"/>
          <!-- Warm Japanese-Taiwanese Clinic Timber Slats -->
          <rect x="0" y="324" width="1280" height="156" fill="#dfd4c1"/>
          <g stroke="#cbbda5" stroke-width="2">
            <line x1="80" y1="324" x2="80" y2="476"/><line x1="160" y1="324" x2="160" y2="476"/>
            <line x1="240" y1="324" x2="240" y2="476"/><line x1="320" y1="324" x2="320" y2="476"/>
            <line x1="960" y1="324" x2="960" y2="476"/><line x1="1040" y1="324" x2="1040" y2="476"/>
            <line x1="1120" y1="324" x2="1120" y2="476"/><line x1="1200" y1="324" x2="1200" y2="476"/>
          </g>
          <polygon points="0,0 440,0 640,480 0,480" fill="url(#medGlow)"/>

          <!-- Clinic Wooden & Celadon Sign -->
          <g>
            <rect x="382" y="58" width="516" height="76" rx="6" fill="#235c52" stroke="#18423b" stroke-width="2"/>
            <rect x="414" y="80" width="32" height="32" rx="4" fill="#faf6ee"/>
            <rect x="426" y="86" width="8" height="20" fill="#235c52"/>
            <rect x="420" y="92" width="20" height="8" fill="#235c52"/>
            <text x="664" y="107" text-anchor="middle" fill="#faf6ee" font-family="'Noto Serif TC', serif" font-size="30" font-weight="700" letter-spacing="3">安心社區診所・藥局</text>
          </g>

          <!-- Left LED Queue Number Display + Potted Plant -->
          <g>
            <rect x="64" y="120" width="268" height="156" rx="6" fill="#222a30" stroke="#7c8a91" stroke-width="3.5"/>
            <rect x="76" y="132" width="244" height="132" rx="3" fill="#151b1f"/>
            <text x="198" y="162" text-anchor="middle" fill="#b4c0c7" font-family="'Noto Sans TC', sans-serif" font-size="17" font-weight="700" letter-spacing="4">目前看診叫號</text>
            <text x="198" y="236" text-anchor="middle" fill="#e56b55" font-family="'IBM Plex Mono', monospace" font-size="66" font-weight="700">028</text>
            <!-- Soft leafy potted plant under the sign -->
            <path d="M96 420 Q72 364 114 344 Q124 384 114 420 Z" fill="#467a63"/>
            <path d="M114 420 Q124 352 162 362 Q146 398 128 420 Z" fill="#578f75"/>
            <path d="M104 420 Q92 342 132 326 Q136 376 118 420 Z" fill="#3a6b55"/>
            <polygon points="88,420 144,420 136,472 96,472" fill="#b57a54" stroke="#855537" stroke-width="2"/>
          </g>

          <!-- Right Glass-Front Pharmacy Apothecary Cabinet -->
          <g>
            <rect x="926" y="112" width="292" height="270" rx="5" fill="#faf7f0" stroke="#8fa69c" stroke-width="4"/>
            <rect x="926" y="112" width="292" height="30" fill="#235c52"/>
            <text x="1072" y="132" text-anchor="middle" fill="#faf6ee" font-family="'Noto Sans TC', sans-serif" font-size="14" font-weight="700" letter-spacing="3">調劑藥局</text>
            <line x1="930" y1="222" x2="1214" y2="222" stroke="#c3d0c9" stroke-width="4"/>
            <line x1="930" y1="306" x2="1214" y2="306" stroke="#c3d0c9" stroke-width="4"/>
            <!-- Amber medicine bottles & neatly stacked Taiwan paper medicine bags -->
            <g>
              <rect x="954" y="168" width="32" height="50" rx="4" fill="#9c622e"/><rect x="960" y="158" width="20" height="10" rx="2" fill="#e8e2d5"/>
              <rect x="996" y="176" width="30" height="42" rx="4" fill="#824f22"/><rect x="1001" y="166" width="20" height="10" rx="2" fill="#e8e2d5"/>
              <rect x="1042" y="164" width="44" height="54" rx="3" fill="#e8f2ee" stroke="#7ea699" stroke-width="1.5"/>
              <rect x="1096" y="170" width="46" height="48" rx="3" fill="#f7ebd2" stroke="#c7a565" stroke-width="1.5"/>
              <rect x="1152" y="174" width="44" height="44" rx="3" fill="#f2dfd9" stroke="#bd7d6c" stroke-width="1.5"/>
              <!-- Second shelf: packed 藥袋 -->
              <rect x="956" y="250" width="66" height="52" rx="2" fill="#ffffff" stroke="#a6b8b0" stroke-width="1.5"/>
              <line x1="968" y1="268" x2="1010" y2="268" stroke="#235c52" stroke-width="2.5"/>
              <line x1="968" y1="280" x2="1002" y2="280" stroke="#99aba3" stroke-width="2"/>
              <rect x="1038" y="246" width="54" height="56" rx="3" fill="#d8ebe3" stroke="#6f9c8d" stroke-width="1.5"/>
              <rect x="1106" y="252" width="84" height="50" rx="3" fill="#f3e6cf" stroke="#b8985f" stroke-width="1.5"/>
            </g>
          </g>

          <!-- Clinic Reception Counter + NHI Acrylic Stand -->
          <rect x="0" y="472" width="1280" height="24" fill="#faf7f0"/>
          <line x1="0" y1="472" x2="1280" y2="472" stroke="#d5cfc2" stroke-width="2"/>
          <rect x="0" y="496" width="1280" height="224" fill="#235c52"/>
          <rect x="158" y="438" width="188" height="42" rx="4" fill="#f7ebd2" stroke="#b57c28" stroke-width="2"/>
          <text x="252" y="465" text-anchor="middle" fill="#6b440e" font-family="'Noto Sans TC', sans-serif" font-size="17" font-weight="800">請出示健保卡</text>
        </svg>`;

      case "supermarket":
      default:
        return `
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="strWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#f7efe0"/>
              <stop offset="100%" stop-color="#eadbc2"/>
            </linearGradient>
            <linearGradient id="strCooler" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#eaf4f7"/>
              <stop offset="100%" stop-color="#d2e4ea"/>
            </linearGradient>
            <radialGradient id="strLampGlow" cx="50%" cy="22%" r="52%">
              <stop offset="0%" stop-color="#fff9e3" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#fff9e3" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <!-- Warm late-afternoon / evening 24H convenience store interior -->
          <rect width="1280" height="720" fill="url(#strWall)"/>
          <rect width="1280" height="720" fill="url(#strLampGlow)"/>

          <!-- Iconic Taiwan Convenience Store Tricolor Fascia -->
          <rect x="0" y="0" width="1280" height="20" fill="#c95c30"/>
          <rect x="0" y="20" width="1280" height="12" fill="#247858"/>
          <rect x="0" y="32" width="1280" height="8" fill="#b33d29"/>

          <!-- Hanging Wooden-Frame Store Sign -->
          <g>
            <line x1="470" y1="40" x2="470" y2="66" stroke="#52463a" stroke-width="4"/>
            <line x1="810" y1="40" x2="810" y2="66" stroke="#52463a" stroke-width="4"/>
            <rect x="410" y="64" width="460" height="72" rx="5" fill="#225b50" stroke="#18423a" stroke-width="2"/>
            <rect x="418" y="72" width="444" height="56" rx="3" fill="none" stroke="#e4c586" stroke-width="1" opacity="0.55"/>
            <text x="640" y="111" text-anchor="middle" fill="#faf6ee" font-family="'Noto Serif TC', serif" font-size="30" font-weight="700" letter-spacing="4">台灣便利商店・24H</text>
          </g>

          <!-- Left Illuminated Cold Drink Cooler -->
          <g>
            <rect x="48" y="128" width="304" height="320" rx="5" fill="#46545e"/>
            <rect x="60" y="140" width="280" height="296" rx="2" fill="url(#strCooler)"/>
            <line x1="60" y1="230" x2="340" y2="230" stroke="#7c8f99" stroke-width="5"/>
            <line x1="60" y1="328" x2="340" y2="328" stroke="#7c8f99" stroke-width="5"/>
            <!-- Tea bottles (top shelf) -->
            <g>
              <rect x="82" y="168" width="34" height="58" rx="5" fill="#d97b45"/><rect x="91" y="158" width="16" height="10" rx="2" fill="#8f451d"/>
              <rect x="130" y="162" width="34" height="64" rx="5" fill="#3f8f6f"/><rect x="139" y="152" width="16" height="10" rx="2" fill="#235c46"/>
              <rect x="178" y="170" width="34" height="56" rx="5" fill="#4f82ad"/><rect x="187" y="160" width="16" height="10" rx="2" fill="#2e5678"/>
              <rect x="226" y="164" width="34" height="62" rx="5" fill="#bd6476"/><rect x="235" y="154" width="16" height="10" rx="2" fill="#7d3b48"/>
              <rect x="274" y="166" width="34" height="60" rx="5" fill="#d4a746"/><rect x="283" y="156" width="16" height="10" rx="2" fill="#8f6b1e"/>
            </g>
            <!-- Fresh milk & soy milk cartons (middle shelf) -->
            <g>
              <polygon points="84,264 108,248 132,264 132,324 84,324" fill="#faf7f1" stroke="#7e9bb0" stroke-width="2"/>
              <rect x="84" y="286" width="48" height="16" fill="#4f82ad"/>
              <polygon points="148,264 172,248 196,264 196,324 148,324" fill="#f7ebd2" stroke="#b88a35" stroke-width="2"/>
              <rect x="148" y="286" width="48" height="16" fill="#c98f32"/>
              <polygon points="212,264 236,248 260,264 260,324 212,324" fill="#dfede4" stroke="#3f8260" stroke-width="2"/>
              <rect x="212" y="286" width="48" height="16" fill="#3f8260"/>
              <polygon points="276,264 300,248 324,264 324,324 276,324" fill="#f4dfe2" stroke="#b35262" stroke-width="2"/>
            </g>
            <!-- Glass door vertical handle & subtle reflection -->
            <rect x="196" y="140" width="6" height="296" fill="#46545e"/>
            <polygon points="60,140 120,140 76,436 60,436" fill="#ffffff" opacity="0.22"/>
          </g>

          <!-- Right Coffee Machine & Steaming Tea Egg Crock (茶葉蛋) -->
          <g>
            <rect x="926" y="156" width="288" height="292" rx="5" fill="#faf6ee" stroke="#c7b69f" stroke-width="4"/>
            <!-- Commercial Espresso Machine -->
            <rect x="954" y="188" width="108" height="154" rx="4" fill="#27313b" stroke="#182026" stroke-width="2"/>
            <rect x="972" y="210" width="72" height="44" rx="2" fill="#3d7fa6"/>
            <rect x="990" y="280" width="36" height="46" rx="2" fill="#f3e2c2"/>
            <line x1="990" y1="292" x2="1026" y2="292" stroke="#b8432e" stroke-width="4"/>
            <!-- Ceramic Tea Egg Crock with Animated Rising Steam -->
            <ellipse cx="1138" cy="322" rx="48" ry="26" fill="#6e3a13"/>
            <ellipse cx="1138" cy="312" rx="42" ry="15" fill="#8f4e1c"/>
            <!-- Tea eggs peeking out -->
            <ellipse cx="1124" cy="310" rx="11" ry="8" fill="#592e0f"/>
            <ellipse cx="1146" cy="308" rx="11" ry="8" fill="#633311"/>
            <ellipse cx="1136" cy="315" rx="10" ry="7" fill="#4f280c"/>
            <!-- Gentle rising steam wisps -->
            <g fill="none" stroke="#c9b49a" stroke-width="2.5" stroke-linecap="round" opacity="0.72">
              <path d="M1122 288 Q1114 270 1124 252">
                <animate attributeName="opacity" values="0.25;0.75;0.25" dur="3.2s" repeatCount="indefinite"/>
              </path>
              <path d="M1140 284 Q1148 264 1138 244">
                <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.8s" repeatCount="indefinite"/>
              </path>
              <path d="M1156 290 Q1162 272 1152 256">
                <animate attributeName="opacity" values="0.3;0.75;0.3" dur="3.6s" repeatCount="indefinite"/>
              </path>
            </g>
            <text x="1138" y="394" text-anchor="middle" fill="#6b3a12" font-family="'Noto Serif TC', serif" font-size="18" font-weight="700">茶葉蛋</text>
            <text x="1008" y="394" text-anchor="middle" fill="#27313b" font-family="'Noto Serif TC', serif" font-size="18" font-weight="700">現煮咖啡</text>
          </g>

          <!-- Warm Checkout Counter & POS Display -->
          <rect x="0" y="472" width="1280" height="28" fill="#f0dfc1"/>
          <line x1="0" y1="472" x2="1280" y2="472" stroke="#faf2e1" stroke-width="2"/>
          <rect x="0" y="500" width="1280" height="220" fill="#9c4226"/>
          <rect x="132" y="430" width="154" height="50" rx="4" fill="#1d252c" stroke="#3d4954" stroke-width="2"/>
          <text x="209" y="463" text-anchor="middle" fill="#76c893" font-family="'IBM Plex Mono', monospace" font-size="22" font-weight="700">NT$150</text>
        </svg>`;
    }
  }

  // =========================================================================
  // Soft Watercolor & Sepia-Ink Character Placeholders
  // (Automatically replaced when you drop PNGs into assets/characters/*.png)
  // =========================================================================
  function renderCharacterSVG(charId, mood = "helpful") {
    const configs = {
      police_officer: {
        skinTop: "#f5d4ba",
        skinBot: "#e7bc9a",
        skinShadow: "#d19c78",
        hair: "#322926",
        outfitTop: "#2f4a63",
        outfitBot: "#20364a",
        outfitAccent: "#456582",
        collar: "#f7f2e7",
        badge: "#cfa655",
        hat: "police",
        hairStyle: "bob"
      },
      station_attendant: {
        skinTop: "#f5d3b7",
        skinBot: "#e6b996",
        skinShadow: "#d19e7a",
        hair: "#36302e",
        outfitTop: "#365678",
        outfitBot: "#243d57",
        outfitAccent: "#5a82a8",
        collar: "#eef3f7",
        badge: "#9bc2db",
        hat: "station",
        hairStyle: "short"
      },
      nurse: {
        skinTop: "#f6d7be",
        skinBot: "#e9bfa0",
        skinShadow: "#d6a482",
        hair: "#473126",
        outfitTop: "#497d70",
        outfitBot: "#356156",
        outfitAccent: "#6b9c8f",
        collar: "#f9f5ec",
        badge: "#c9745d",
        hat: "none",
        hairStyle: "bun"
      },
      doctor: {
        skinTop: "#f0c9a8",
        skinBot: "#e0b18b",
        skinShadow: "#c9966f",
        hair: "#3b3532",
        outfitTop: "#f7f3ea",
        outfitBot: "#e5ddd0",
        outfitAccent: "#3b6e62",
        collar: "#3b6e62",
        badge: "#3b6e62",
        hat: "glasses",
        hairStyle: "parted"
      },
      store_clerk: {
        skinTop: "#f2ccb0",
        skinBot: "#e2b490",
        skinShadow: "#cc9975",
        hair: "#322a27",
        outfitTop: "#b85c42",
        outfitBot: "#91412c",
        outfitAccent: "#3f7a5e",
        collar: "#f7f1e3",
        badge: "#d6b062",
        hat: "visor",
        hairStyle: "short"
      }
    };

    const c = configs[charId] || configs.store_clerk;
    const ink = "#4b3a2f";
    const gid = `ch_${charId}`;

    const mouthPath =
      mood === "happy"
        ? "M138 164 Q150 175 162 164"
        : mood === "thinking"
        ? "M143 166 Q150 164 157 166"
        : "M140 165 Q150 172 160 165";

    const hairBack =
      c.hairStyle === "bun"
        ? `<circle cx="150" cy="54" r="22" fill="${c.hair}" stroke="${ink}" stroke-width="1.6"/>
           <path d="M96 122 C94 74 116 56 150 56 C184 56 206 74 204 122 C202 150 186 168 150 168 C114 168 98 150 96 122 Z" fill="${c.hair}" stroke="${ink}" stroke-width="1.6"/>`
        : c.hairStyle === "bob"
        ? `<path d="M94 118 C94 64 118 52 150 52 C182 52 206 64 206 118 L210 182 C192 192 108 192 90 182 Z" fill="${c.hair}" stroke="${ink}" stroke-width="1.6"/>`
        : `<path d="M98 112 C96 68 118 54 150 54 C182 54 204 68 202 112 C200 132 184 142 150 142 C116 142 100 132 98 112 Z" fill="${c.hair}" stroke="${ink}" stroke-width="1.6"/>`;

    const accessory =
      c.hat === "police"
        ? `<path d="M96 86 Q150 54 204 86 L198 62 Q150 44 102 62 Z" fill="#243a50" stroke="${ink}" stroke-width="1.7"/>
           <path d="M97 84 Q150 74 203 84 L200 91 Q150 83 100 91 Z" fill="#1d2b38" stroke="${ink}" stroke-width="1.4"/>
           <circle cx="150" cy="68" r="6.5" fill="#d6b05c" stroke="${ink}" stroke-width="1.2"/>`
        : c.hat === "station"
        ? `<path d="M98 86 Q150 57 202 86 L196 65 Q150 49 104 65 Z" fill="#264566" stroke="${ink}" stroke-width="1.7"/>
           <path d="M99 84 Q150 75 201 84 L198 90 Q150 83 102 90 Z" fill="#5282ad" stroke="${ink}" stroke-width="1.3"/>
           <rect x="143" y="64" width="14" height="8" rx="1.5" fill="#e8f0f6" stroke="${ink}" stroke-width="1"/>`
        : c.hat === "visor"
        ? `<path d="M96 90 Q150 64 204 90 L199 77 Q150 58 101 77 Z" fill="#3f7a5e" stroke="${ink}" stroke-width="1.6"/>
           <rect x="134" y="71" width="32" height="8" rx="2" fill="#f5e9d2" stroke="${ink}" stroke-width="1.1"/>`
        : c.hat === "glasses"
        ? `<circle cx="131" cy="133" r="14" fill="rgba(255,252,244,0.22)" stroke="${ink}" stroke-width="1.7"/>
           <circle cx="169" cy="133" r="14" fill="rgba(255,252,244,0.22)" stroke="${ink}" stroke-width="1.7"/>
           <line x1="145" y1="133" x2="155" y2="133" stroke="${ink}" stroke-width="1.5"/>`
        : "";

    return `
      <svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${gid}_skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${c.skinTop}"/>
            <stop offset="100%" stop-color="${c.skinBot}"/>
          </linearGradient>
          <linearGradient id="${gid}_out" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${c.outfitTop}"/>
            <stop offset="100%" stop-color="${c.outfitBot}"/>
          </linearGradient>
        </defs>
        <!-- Soft painterly shoulders & uniform -->
        <path d="M52 342 C58 258 92 222 150 222 C208 222 242 258 248 342 Z" fill="url(#${gid}_out)" stroke="${ink}" stroke-width="1.8"/>
        <path d="M118 223 L150 278 L182 223 Z" fill="${c.collar}" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M141 232 L150 278 L159 232 Z" fill="${c.outfitAccent}" opacity="0.88"/>
        <!-- Gentle lapel fold lines -->
        <path d="M116 226 L138 268" stroke="${ink}" stroke-width="1.2" opacity="0.45"/>
        <path d="M184 226 L162 268" stroke="${ink}" stroke-width="1.2" opacity="0.45"/>
        <rect x="178" y="258" width="30" height="13" rx="2" fill="${c.badge}" stroke="${ink}" stroke-width="1.2" opacity="0.92"/>
        <!-- Neck & chin wash shadow -->
        <path d="M136 188 L136 224 Q150 232 164 224 L164 188 Z" fill="url(#${gid}_skin)" stroke="${ink}" stroke-width="1.6"/>
        <path d="M137 194 Q150 207 163 194 L163 205 Q150 214 137 205 Z" fill="${c.skinShadow}" opacity="0.55"/>
        ${hairBack}
        <!-- Ears -->
        <ellipse cx="101" cy="136" rx="8.5" ry="11" fill="${c.skinBot}" stroke="${ink}" stroke-width="1.5"/>
        <ellipse cx="199" cy="136" rx="8.5" ry="11" fill="${c.skinBot}" stroke="${ink}" stroke-width="1.5"/>
        <!-- Tapered hand-drawn face contour -->
        <path d="M103 116 C103 82 122 74 150 74 C178 74 197 82 197 116 C197 152 184 190 150 194 C116 190 103 152 103 116 Z" fill="url(#${gid}_skin)" stroke="${ink}" stroke-width="1.7"/>
        <!-- Soft organic bangs -->
        <path d="M102 115 C107 82 126 72 150 72 C174 72 193 82 198 115 C182 96 168 94 154 100 C140 93 120 96 102 115 Z" fill="${c.hair}" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Warm expressive eyes -->
        <ellipse cx="131" cy="133" rx="4.2" ry="4.8" fill="${ink}"/>
        <ellipse cx="169" cy="133" rx="4.2" ry="4.8" fill="${ink}"/>
        <circle cx="132.5" cy="131.5" r="1.4" fill="#fffaf0"/>
        <circle cx="170.5" cy="131.5" r="1.4" fill="#fffaf0"/>
        <path d="M121 121 Q131 117 140 121" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M160 121 Q169 117 179 121" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Watercolor cheek wash -->
        <ellipse cx="119" cy="148" rx="9" ry="5" fill="#d98074" opacity="0.22"/>
        <ellipse cx="181" cy="148" rx="9" ry="5" fill="#d98074" opacity="0.22"/>
        <!-- Delicate nose & warm smile -->
        <path d="M150 136 Q148 146 152 149" fill="none" stroke="${c.skinShadow}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="${mouthPath}" fill="none" stroke="#8a4b43" stroke-width="2" stroke-linecap="round"/>
        ${accessory}
      </svg>`;
  }

  return {
    getLogoMarkup,
    getCharacterMarkup,
    getBackgroundMarkup,
    setCustomAsset,
    resetCustomAsset,
    hasCustomAsset,
    getArtProgress,
    isAllArtReady,
    probeDropInAssets
  };
})();
