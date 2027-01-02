/* Streak and flowering-tree rules, plus the tree drawing. */
(function (root) {
  const MAX_DAYS = 365;
  const WILT_AFTER = 7;

  const dayNumber = date => Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);

  function visitStreak(streak, today) {
    if (streak && streak.last >= today) return streak;
    const count = streak && today - streak.last === 1 ? streak.count + 1 : 1;
    return { count, best: Math.max(count, streak?.best || 0), last: today };
  }

  const isDead = (tree, today) => Boolean(tree) && today - tree.last > WILT_AFTER;

  // A visit waters a living tree once per day. A dead tree stays dead until a lesson starts.
  function visitTree(tree, today) {
    if (!tree) return { days: 1, last: today, seed: 1 };
    if (isDead(tree, today) || tree.last >= today) return tree;
    return { ...tree, days: Math.min(MAX_DAYS, tree.days + 1), last: today };
  }

  function startLesson(tree, today) {
    if (tree && isDead(tree, today)) return { days: 1, last: today, seed: (tree.seed || 1) + 1 };
    return visitTree(tree, today);
  }

  function stageName(days) {
    const stages = [[2, "Tiny seed"], [13, "Sprout"], [44, "Seedling"], [119, "Sapling"], [239, "Young tree"], [299, "Budding tree"], [364, "Blossoming tree"]];
    return (stages.find(([last]) => days <= last) || [0, "Full bloom"])[1];
  }

  const PALETTES = {
    pl: { blossom: "#ff8fb3", core: "#ffd45c", leaf: "#6fbf73", name: "cherry blossom" },
    hu: { blossom: "#ffd54a", core: "#ff8a3d", leaf: "#59b58a", name: "golden rain tree" },
    lt: { blossom: "#b79cff", core: "#fff1a8", leaf: "#7cbc5c", name: "lilac" }
  };

  // The pot rocks and blinks; both stop for people who ask for reduced motion.
  const MOTION = `<style>.pot-sway{transform-origin:110px 222px;animation:pot-sway 3s ease-in-out infinite}.pot-eye{transform-box:fill-box;transform-origin:center;animation:pot-blink 4s infinite}@keyframes pot-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}@keyframes pot-blink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}@media(prefers-reduced-motion:reduce){.pot-sway,.pot-eye{animation:none}}</style>`;

  // Golden-angle spread keeps each leaf and flower in place as new ones appear.
  function spread(i, total, cx, cy, radius) {
    const distance = radius * Math.sqrt((i % total + 0.5) / total), angle = i * 2.39996;
    return [cx + distance * Math.cos(angle), cy + distance * Math.sin(angle) * 0.82];
  }

  function treeSVG(language, days, dead) {
    const colors = PALETTES[language] || PALETTES.pl;
    const growth = Math.min(days, MAX_DAYS) / MAX_DAYS;
    const height = days <= 2 ? 0 : 14 + 108 * Math.sqrt(growth);
    const top = 178 - height;
    const crown = 8 + 58 * Math.sqrt(growth);
    const trunk = 2.5 + 10 * growth;
    const bark = dead ? "#8d8078" : days < 45 ? "#6da85a" : "#8a5a44";
    let art = "";
    if (days <= 2) {
      art = `<ellipse cx="110" cy="175" rx="9" ry="6.5" fill="${dead ? "#8d8078" : "#a8703f"}" transform="rotate(-20 110 175)"/>`;
    } else {
      art = `<path d="M110 180 C${108 - trunk} ${178 - height * 0.4} ${112 + trunk} ${178 - height * 0.65} 110 ${top}" stroke="${bark}" stroke-width="${trunk}" fill="none" stroke-linecap="round"/>`;
      if (days >= 45) {
        art += [[-1, 0.42], [1, 0.56], [-1, 0.75], [1, 0.86]].map(([side, at]) =>
          `<path d="M110 ${178 - height * at} q${side * crown * 0.35} -4 ${side * crown * 0.68} ${-crown * 0.32}" stroke="${bark}" stroke-width="${trunk * 0.4}" fill="none" stroke-linecap="round"/>`).join("");
      }
      if (!dead) {
        const leaves = Math.min(130, 2 + Math.floor(days / 2.6));
        for (let i = 0; i < leaves; i++) {
          const [x, y] = spread(i, leaves, 110, top + crown * 0.15, crown);
          art += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${days < 45 ? 8 : 9}" ry="${days < 45 ? 4 : 6}" fill="${colors.leaf}" opacity="${i % 3 ? 0.95 : 0.72}" transform="rotate(${(i * 47) % 180} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }
        const flowers = days < 30 ? 0 : Math.floor((days - 25) / 5);
        for (let i = 0; i < flowers; i++) {
          const [x, y] = spread(i * 7 + 3, 80, 110, top + crown * 0.12, crown);
          const petals = [0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-3.4" r="3.1" transform="rotate(${a})"/>`).join("");
          art += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" fill="${colors.blossom}">${petals}<circle r="2" fill="${colors.core}"/></g>`;
        }
      } else {
        art += [0, 1, 2, 3].map(i => `<ellipse cx="${68 + i * 27}" cy="${206 - (i % 2) * 3}" rx="7" ry="3" fill="#b09a72"/>`).join("");
      }
    }
    const pot = `<ellipse cx="110" cy="182" rx="42" ry="8" fill="#6e4c3b"/><path d="M62 180h96l-13 36q-2 6-9 6H84q-7 0-9-6z" fill="#e7926b"/><rect x="58" y="176" width="104" height="11" rx="5" fill="#f2a981"/><circle class="pot-eye" cx="96" cy="202" r="3" fill="#4a302a"/><circle class="pot-eye" cx="124" cy="202" r="3" fill="#4a302a"/><path d="${dead ? "M103 212q7-6 14 0" : "M103 207q7 7 14 0"}" stroke="#4a302a" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="87" cy="209" r="4" fill="#ff8d8d" opacity=".55"/><circle cx="133" cy="209" r="4" fill="#ff8d8d" opacity=".55"/><text x="110" y="190" font-size="20" text-anchor="middle" dominant-baseline="central">🎀</text>`;
    const label = dead ? "A wilted tree in a pot" : `${stageName(days)} of a ${colors.name}, day ${days} of ${MAX_DAYS}`;
    return `<svg class="tree-art" viewBox="0 0 220 228" role="img" aria-label="${label}">${MOTION}<g class="${dead ? "" : "pot-sway"}">${days <= 2 ? pot + art : art + pot}</g></svg>`;
  }

  const api = { MAX_DAYS, WILT_AFTER, dayNumber, visitStreak, isDead, visitTree, startLesson, stageName, treeSVG, PALETTES };
  if (typeof module !== "undefined") module.exports = api;
  else root.PLCGarden = api;
})(typeof window !== "undefined" ? window : globalThis);
