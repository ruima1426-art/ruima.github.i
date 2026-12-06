/* 花束数据与手绘 SVG 花束。所有花语、祝福都可以在这里直接修改。 */
(function () {
  const FLOWERS = [
    {
      id: 'rose',
      name: '红玫瑰',
      en: 'RED ROSE',
      language: '热烈、真挚、毫无保留的爱',
      wish: '{name}，愿你往后的每一次心动都不被辜负，想爱的人都在身边，想走的路都开满花。',
      palette: { petal: '#a51f3b', dark: '#6d1026', light: '#cf5267', center: '#4d0a1a', leaf: '#5f6f46', ribbon: '#7c1b32' }
    },
    {
      id: 'camellia',
      name: '白山茶',
      en: 'WHITE CAMELLIA',
      language: '纯真、克制、珍重',
      wish: '{name}，愿你永远保留心里那块干净的地方，见过世界的复杂，也仍然选择温柔。',
      palette: { petal: '#f7f0e1', dark: '#ddd0bb', light: '#fffdf7', center: '#d6a94f', leaf: '#566b42', ribbon: '#a99174' }
    },
    {
      id: 'sunflower',
      name: '向日葵',
      en: 'SUNFLOWER',
      language: '沉默的守护、向阳而生',
      wish: '{name}，愿你总是朝着有光的方向生长，偶尔阴天，也记得自己就是太阳。',
      palette: { petal: '#e7ac35', dark: '#b9781d', light: '#f6cd63', center: '#5f3b22', leaf: '#4f6b3b', ribbon: '#b27a2e' }
    },
    {
      id: 'narcissus',
      name: '水仙花',
      en: 'NARCISSUS',
      language: '自爱、清雅、思念',
      wish: '{name}，愿你先成为自己最喜欢的人，再去爱这个世界；被爱很好，爱自己也很好。',
      palette: { petal: '#fbf6e8', dark: '#e3d8c3', light: '#fffef9', center: '#e0b33f', leaf: '#5b7245', ribbon: '#9b8c6f' }
    },
    {
      id: 'wildrose',
      name: '蔷薇花',
      en: 'WILD ROSE',
      language: '温柔的思念、美好的期许',
      wish: '{name}，愿所有来不及说出口的想念，最后都能变成一次好好的见面。',
      palette: { petal: '#d97d8d', dark: '#a74d63', light: '#f2b9c2', center: '#d5a54a', leaf: '#5a6e43', ribbon: '#a95a68' }
    },
    {
      id: 'violet',
      name: '紫罗兰',
      en: 'VIOLET',
      language: '永恒的美、忠诚、质朴',
      wish: '{name}，愿你拥有一份不喧哗的坚定，在漫长的岁月里，始终被真诚对待。',
      palette: { petal: '#7b5c9f', dark: '#4f346f', light: '#ad92c7', center: '#e2bd5a', leaf: '#556b43', ribbon: '#6d528c' }
    },
    {
      id: 'tulip',
      name: '郁金香',
      en: 'TULIP',
      language: '热烈、祝福、永恒',
      wish: '{name}，愿你的二十岁有孤注一掷的勇气，也有随时可以回头的怀抱。',
      palette: { petal: '#d65d53', dark: '#a83b39', light: '#ee9182', center: '#7c2e2b', leaf: '#526c42', ribbon: '#a8403b' }
    },
    {
      id: 'lily',
      name: '百合花',
      en: 'LILY',
      language: '纯洁、顺遂、百年好合',
      wish: '{name}，愿你此后的日子清清朗朗，所求皆如愿，所行皆坦途。',
      palette: { petal: '#f7eedc', dark: '#ddcbb2', light: '#fffdf6', center: '#c89a45', leaf: '#4e6640', ribbon: '#b19a77' }
    },
    {
      id: 'clivia',
      name: '君子兰',
      en: 'CLIVIA',
      language: '君子之风、高贵、美满',
      wish: '{name}，愿你始终保有体面与锋芒，温润而有力量，走到哪里都自带光。',
      palette: { petal: '#d8752e', dark: '#a44e19', light: '#efa451', center: '#f0c46b', leaf: '#3f5d3a', ribbon: '#9a5b2b' }
    },
    {
      id: 'hyacinth',
      name: '风信子',
      en: 'HYACINTH',
      language: '新生、希望、重燃',
      wish: '{name}，愿你把过去的遗憾轻轻放下，从今天起，每一天都算数，每一步都向着春天。',
      palette: { petal: '#835fae', dark: '#5b3f86', light: '#b295d0', center: '#e5c36c', leaf: '#4d6a40', ribbon: '#6b4d93' }
    },
    {
      id: 'cherry',
      name: '樱花',
      en: 'CHERRY BLOSSOM',
      language: '珍惜当下、温柔、希望',
      wish: '{name}，愿你在最好的年纪里，勇敢盛开，也从容落下，永远拥有重新开始的勇气。',
      palette: { petal: '#f2b7c3', dark: '#d78699', light: '#ffe0e7', center: '#c98661', leaf: '#6c7b4d', ribbon: '#c0798c' }
    }
  ];

  const CAKE_WISHES = [
    '{name}，愿你二十岁的风，吹来的都是好消息。往后的日子，有热爱可奔赴，也有归途可回。',
    '{name}，愿你始终有把日子过成喜欢模样的勇气，也有被人好好爱着的运气。',
    '{name}，愿你不必追赶谁的光，你自己就是一颗正在发亮的星球。',
    '{name}，愿你想要的都拥有，得不到的都释怀；从今往后，日日都有小欢喜。',
    '{name}，愿你走过山川湖海，仍觉得人间值得；吹灭蜡烛的时候，愿望已经在路上了。',
    '{name}，愿你的二十岁，清醒也浪漫，柔软也勇敢，永远真诚，永远自由。',
    '{name}，愿你身边一直有说得上话的人，碗里有热汤，心里有不灭的光。',
    '{name}，愿所有遗憾都留在昨天，所有期待都在明天等你；今天的这块甜，先替你庆祝。'
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function seedFrom(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function pickFlower(seedText) {
    const rnd = mulberry32(seedFrom(seedText || String(Date.now())));
    return FLOWERS[Math.floor(rnd() * FLOWERS.length)];
  }

  function getFlower(id) {
    return FLOWERS.find(f => f.id === id) || null;
  }

  function pickCakeWish(seedText) {
    const rnd = mulberry32(seedFrom(seedText + ':cake'));
    return CAKE_WISHES[Math.floor(rnd() * CAKE_WISHES.length)];
  }

  function petal(cx, cy, rx, ry, rot, fill, opacity = 1, stroke = 'none') {
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${opacity}" stroke="${stroke}" transform="rotate(${rot})"/>`;
  }

  function roseBloom(p) {
    let s = '<g>';
    for (let i = 0; i < 8; i++) s += petal(0, -17, 16, 27, i * 45, p.dark, 0.92);
    for (let i = 0; i < 6; i++) s += petal(0, -12, 12, 20, i * 60 + 24, p.petal, 0.96);
    for (let i = 0; i < 5; i++) s += petal(0, -7, 8, 14, i * 72 + 10, p.light, 0.98);
    s += `<path d="M0,6 C-8,0 -8,-9 0,-12 C8,-9 8,0 0,6Z" fill="${p.dark}" opacity=".72"/>`;
    s += `<path d="M-2,2 C-7,-4 -4,-10 1,-8 C5,-6 4,0 -2,2Z" fill="${p.light}" opacity=".42"/>`;
    s += '</g>';
    return s;
  }

  function camelliaBloom(p) {
    let s = '<g>';
    for (let i = 0; i < 7; i++) s += petal(0, -20, 17, 29, i * 51.4, p.dark, 0.7);
    for (let i = 0; i < 7; i++) s += petal(0, -14, 14, 24, i * 51.4 + 12, p.petal, 0.96);
    s += `<circle cx="0" cy="0" r="9" fill="${p.center}" opacity=".9"/>`;
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      s += `<circle cx="${Math.cos(a) * 6}" cy="${Math.sin(a) * 6}" r="1.7" fill="#fff4c8" opacity=".9"/>`;
    }
    s += '</g>';
    return s;
  }

  function sunflowerBloom(p) {
    let s = '<g>';
    for (let i = 0; i < 20; i++) {
      s += `<path d="M0,-11 Q7,-31 0,-49 Q-7,-31 0,-11Z" fill="${i % 2 ? p.petal : p.light}" transform="rotate(${i * 18})"/>`;
    }
    s += `<circle r="22" fill="${p.center}"/>`;
    s += `<circle r="16" fill="${p.dark}" opacity=".36"/>`;
    for (let i = 0; i < 18; i++) {
      const a = i * 2.399;
      const r = 2 + 15 * Math.sqrt(i / 18);
      s += `<circle cx="${Math.cos(a) * r}" cy="${Math.sin(a) * r}" r="1.7" fill="#e4bd69" opacity=".82"/>`;
    }
    s += '</g>';
    return s;
  }

  function narcissusBloom(p) {
    let s = '<g>';
    for (let i = 0; i < 6; i++) s += petal(0, -18, 13, 27, i * 60, i % 2 ? p.petal : p.light, 0.97);
    s += `<ellipse cx="0" cy="1" rx="13" ry="11" fill="${p.center}"/>`;
    s += `<path d="M-17,-4 Q0,-24 17,-4 Q0,10 -17,-4Z" fill="${p.light}" opacity=".9"/>`;
    s += `<circle cy="0" r="5.5" fill="#c9942e"/>`;
    s += '</g>';
    return s;
  }

  function wildRoseBloom(p) {
    let s = '<g>';
    const spots = [[0, -13, 1], [20, 10, .8], [-21, 8, .82], [1, 24, .72]];
    for (const [cx, cy, sc] of spots) {
      s += `<g transform="translate(${cx} ${cy}) scale(${sc})">`;
      for (let i = 0; i < 5; i++) s += petal(0, -10, 8, 13, i * 72, p.petal, 0.96);
      s += `<circle r="4" fill="${p.center}"/>`;
      s += '</g>';
    }
    s += `<path d="M-15,26 Q0,17 16,24" fill="none" stroke="${p.dark}" stroke-width="2" opacity=".5"/>`;
    s += '</g>';
    return s;
  }

  function violetBloom(p) {
    let s = '<g>';
    const spots = [[-16, -14], [2, -21], [18, -11], [-7, 3], [11, 9], [-20, 13]];
    spots.forEach(([cx, cy], idx) => {
      s += `<g transform="translate(${cx} ${cy}) rotate(${idx * 17})">`;
      for (let i = 0; i < 5; i++) s += petal(0, -6, 5, 8, i * 72, i % 2 ? p.petal : p.light, 0.96);
      s += `<circle r="2.5" fill="${p.center}"/>`;
      s += '</g>';
    });
    s += '</g>';
    return s;
  }

  function tulipBloom(p) {
    let s = '<g>';
    const spots = [[-20, 2, -.14], [1, -8, 0], [21, 4, .14]];
    spots.forEach(([cx, cy, rot]) => {
      s += `<g transform="translate(${cx} ${cy}) rotate(${rot * 180 / Math.PI})">`;
      s += `<path d="M-16,12 C-18,-16 -8,-34 0,-36 C8,-34 18,-16 16,12 C7,22 -7,22 -16,12Z" fill="${p.dark}"/>`;
      s += `<path d="M-12,10 C-14,-14 -5,-30 0,-32 C5,-30 12,-16 8,8 C4,18 -7,18 -12,10Z" fill="${p.petal}"/>`;
      s += `<path d="M-4,8 C-8,-8 -4,-24 0,-28 C5,-20 7,-4 3,9Z" fill="${p.light}" opacity=".55"/>`;
      s += '</g>';
    });
    s += '</g>';
    return s;
  }

  function lilyBloom(p) {
    let s = '<g>';
    for (let i = 0; i < 6; i++) {
      s += `<path d="M0,3 C9,-12 10,-36 0,-52 C-10,-36 -9,-12 0,3Z" fill="${i % 2 ? p.petal : p.light}" stroke="${p.dark}" stroke-width=".7" opacity=".97" transform="rotate(${i * 60})"/>`;
    }
    s += `<circle r="5" fill="${p.center}" opacity=".9"/>`;
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + .3;
      s += `<line x1="0" y1="0" x2="${Math.cos(a) * 16}" y2="${Math.sin(a) * 16}" stroke="${p.center}" stroke-width="1.6"/>`;
      s += `<circle cx="${Math.cos(a) * 17}" cy="${Math.sin(a) * 17}" r="2.2" fill="#a87028"/>`;
    }
    s += '</g>';
    return s;
  }

  function cliviaBloom(p) {
    let s = '<g>';
    const spots = [[-22, -4, -24], [-8, -22, -10], [8, -28, 4], [23, -12, 17], [30, 5, 31], [-29, 17, -34]];
    spots.forEach(([cx, cy, rot]) => {
      s += `<g transform="translate(${cx} ${cy}) rotate(${rot})">`;
      s += `<path d="M0,18 C-4,4 -4,-10 0,-17 C4,-10 4,4 0,18Z" fill="${p.dark}" opacity=".8"/>`;
      for (let i = 0; i < 5; i++) s += petal(0, -8, 5.5, 12, i * 72, i % 2 ? p.petal : p.light, 0.96);
      s += `<circle cy="-3" r="3.5" fill="${p.center}"/>`;
      s += '</g>';
    });
    s += '</g>';
    return s;
  }

  function hyacinthBloom(p) {
    let s = '<g>';
    for (let row = 0; row < 8; row++) {
      const y = -55 + row * 13;
      const count = row < 2 ? 2 : (row < 6 ? 3 : 2);
      for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) / 2) * 15 + (row % 2 ? 4 : -4);
        s += `<g transform="translate(${x} ${y})">`;
        for (let k = 0; k < 5; k++) s += petal(0, -4, 4, 6.5, k * 72, k % 2 ? p.petal : p.light, 0.98);
        s += `<circle r="1.8" fill="${p.center}"/>`;
        s += '</g>';
      }
    }
    s += `<path d="M0,24 C-8,4 -6,-18 0,-34" fill="none" stroke="${p.leaf}" stroke-width="2.5"/>`;
    s += '</g>';
    return s;
  }

  function cherryBloom(p) {
    let s = '<g>';
    for (let i = 0; i < 5; i++) {
      const petalPath = 'M0,0 C-11,-14 -23,-28 -11,-35 C-5,-39 0,-33 0,-28 C0,-33 5,-39 11,-35 C23,-28 11,-14 0,0Z';
      s += `<path d="${petalPath}" fill="${i % 2 ? p.petal : p.light}" stroke="${p.dark}" stroke-width=".55" opacity=".97" transform="rotate(${i * 72})"/>`;
    }
    s += `<circle r="4" fill="${p.center}" opacity=".85"/>`;
    for (let i = 0; i < 7; i++) {
      const a = i * 2.1;
      s += `<circle cx="${Math.cos(a) * 7}" cy="${Math.sin(a) * 7}" r="1.2" fill="#b76c5b"/>`;
    }
    s += '</g>';
    return s;
  }

  const BLOOM = {
    rose: roseBloom,
    camellia: camelliaBloom,
    sunflower: sunflowerBloom,
    narcissus: narcissusBloom,
    wildrose: wildRoseBloom,
    violet: violetBloom,
    tulip: tulipBloom,
    lily: lilyBloom,
    clivia: cliviaBloom,
    hyacinth: hyacinthBloom,
    cherry: cherryBloom
  };

  function leafMarkup(x, y, rot, scale, color) {
    return `<path d="M0,0 C12,-15 28,-18 38,0 C24,17 10,16 0,0Z" fill="${color}" opacity=".82" transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})"/>`;
  }

  function starMarkup(x, y, r, color, opacity) {
    return `<path d="M${x},${y - r} L${x + r * .26},${y - r * .26} L${x + r},${y} L${x + r * .26},${y + r * .26} L${x},${y + r} L${x - r * .26},${y + r * .26} L${x - r},${y} L${x - r * .26},${y - r * .26}Z" fill="${color}" opacity="${opacity}"/>`;
  }

  function bouquetMarkup(flower, uid = 'bq') {
    const p = flower.palette;
    const bloom = (BLOOM[flower.id] || roseBloom)(p);
    const positions = [
      [118, 196, .92, -6],
      [170, 126, 1.0, -3],
      [224, 102, 1.08, 0],
      [282, 128, .98, 4],
      [334, 188, .9, 7],
      [260, 206, .82, 2],
      [188, 214, .8, -4],
      [306, 238, .76, 5]
    ];
    let stems = '';
    positions.forEach(([x, y], i) => {
      stems += `<path d="M220,438 C${210 + i * 2},360 ${x},330 ${x},${y + (flower.id === 'hyacinth' ? 30 : 5)}" fill="none" stroke="${p.leaf}" stroke-width="2.2" opacity=".75"/>`;
    });
    let leaves = '';
    const leafSpots = [[166, 306, -45, .9], [274, 296, 36, .86], [145, 356, -58, .78], [300, 354, 52, .8], [196, 270, -24, .62], [258, 277, 28, .62], [122, 254, -62, .66], [324, 250, 58, .62]];
    leafSpots.forEach(([x, y, rot, sc]) => { leaves += leafMarkup(x, y, rot, sc, p.leaf); });

    let blooms = '';
    positions.forEach(([x, y, sc, rot]) => {
      blooms += `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${bloom}</g>`;
    });

    let sparkles = '';
    [[92, 118, 3], [380, 142, 2.6], [348, 58, 2], [74, 212, 2.3], [400, 260, 2.1], [112, 78, 1.8]].forEach(([x, y, r]) => {
      sparkles += starMarkup(x, y, r * 1.8, '#e8c78b', .55);
    });

    return `
<svg class="bouquet-svg" viewBox="0 0 440 560" role="img" aria-label="一束${esc(flower.name)}">
  <defs>
    <linearGradient id="${uid}-paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff9ec"/><stop offset=".45" stop-color="#eadbc2"/><stop offset="1" stop-color="#cdb993"/>
    </linearGradient>
    <linearGradient id="${uid}-paper2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8eedb"/><stop offset="1" stop-color="#d9c5a4"/>
    </linearGradient>
    <linearGradient id="${uid}-ribbon" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.ribbon}"/><stop offset="1" stop-color="${p.dark}"/>
    </linearGradient>
    <filter id="${uid}-shadow" x="-30%" y="-30%" width="160%" height="180%">
      <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#000" flood-opacity=".38"/>
    </filter>
  </defs>
  <ellipse cx="220" cy="492" rx="122" ry="18" fill="#000" opacity=".24"/>
  <g filter="url(#${uid}-shadow)">
    <path d="M97,250 C92,180 144,95 220,86 C296,95 348,180 343,250 L300,424 Q220,468 140,424 Z" fill="url(#${uid}-paper)" opacity=".96"/>
    <path d="M124,255 C120,190 160,112 220,104 C280,112 320,190 316,255 L282,414 Q220,446 158,414 Z" fill="url(#${uid}-paper2)" opacity=".55"/>
    ${stems}
    ${leaves}
    ${blooms}
    <path d="M139,302 C160,332 184,362 204,442 L178,452 C152,396 128,350 116,310 Z" fill="#f8eedb" opacity=".92"/>
    <path d="M301,302 C280,332 256,362 236,442 L262,452 C288,396 312,350 324,310 Z" fill="#eadbc2" opacity=".92"/>
    <path d="M204,442 L236,442 L252,470 Q220,485 188,470 Z" fill="#d8c4a2"/>
    <path d="M160,382 Q220,408 280,382" fill="none" stroke="${p.ribbon}" stroke-width="10" opacity=".92"/>
    <g transform="translate(220 386)">
      <path d="M0,0 C-12,-22 -38,-28 -42,-9 C-45,7 -20,12 0,0Z" fill="url(#${uid}-ribbon)"/>
      <path d="M0,0 C12,-22 38,-28 42,-9 C45,7 20,12 0,0Z" fill="url(#${uid}-ribbon)"/>
      <path d="M-3,0 C-18,20 -23,36 -16,48 C-4,42 2,22 4,5Z" fill="url(#${uid}-ribbon)" opacity=".92"/>
      <path d="M3,0 C18,20 23,36 16,48 C4,42 -2,22 -4,5Z" fill="url(#${uid}-ribbon)" opacity=".92"/>
      <circle r="7" fill="${p.petal}"/>
      <circle r="3" fill="${p.light}" opacity=".7"/>
    </g>
  </g>
  ${sparkles}
</svg>`;
  }

  window.InviteFlowers = {
    FLOWERS,
    CAKE_WISHES,
    getFlower,
    pickFlower,
    pickCakeWish,
    bouquetMarkup,
    seedFrom,
    mulberry32
  };
})();
