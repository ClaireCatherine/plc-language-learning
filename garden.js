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
    const pot = `<ellipse cx="110" cy="182" rx="42" ry="8" fill="#6e4c3b"/><path d="M62 180h96l-13 36q-2 6-9 6H84q-7 0-9-6z" fill="#e7926b"/><rect x="58" y="176" width="104" height="11" rx="5" fill="#f2a981"/><circle cx="96" cy="202" r="3" fill="#4a302a"/><circle cx="124" cy="202" r="3" fill="#4a302a"/><path d="${dead ? "M103 212q7-6 14 0" : "M103 207q7 7 14 0"}" stroke="#4a302a" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="87" cy="209" r="4" fill="#ff8d8d" opacity=".55"/><circle cx="133" cy="209" r="4" fill="#ff8d8d" opacity=".55"/>`;
    const label = dead ? "A wilted tree in a pot" : `${stageName(days)} of a ${colors.name}, day ${days} of ${MAX_DAYS}`;
    return `<svg class="tree-art" viewBox="0 0 220 228" role="img" aria-label="${label}">${days <= 2 ? pot + art : art + pot}</svg>`;
  }

  const api = { MAX_DAYS, WILT_AFTER, dayNumber, visitStreak, isDead, visitTree, startLesson, stageName, treeSVG, PALETTES };
  if (typeof module !== "undefined") module.exports = api;
  else root.PLCGarden = api;
})(typeof window !== "undefined" ? window : globalThis);

// Quiz button in the app menu
if(typeof document!=="undefined")document.querySelector(".tools")?.insertAdjacentHTML("beforeend",'<a class="tool tool-link" href="quiz.html"><span>🧩</span>Quiz</a>');

// Load the intermediate pack before the home screen is built
if(typeof document!=="undefined"&&document.readyState==="loading")document.write('<script src="intermediate.js"><\/script>');

// Footprint trail in place of the road
(() => {
  const map = typeof document !== "undefined" && document.getElementById("roadmap");
  if (!map) return;
  const K = 1.4; // extra space between stops so the prints show
  const FOOT = '<ellipse cx="-6" rx="4.5" ry="3.8"/><ellipse cx="2" rx="6" ry="4.8"/><circle cx="10" cy="-3.4" r="2.2"/><circle cx="10.5" cy=".2" r="1.5"/><circle cx="9.5" cy="3.1" r="1.3"/><circle cx="8" cy="5.3" r="1.1"/>';
  const stretch = (y, base) => (y - base) * K + base;
  new MutationObserver(() => map.querySelectorAll(".road").forEach(road => {
    const svg = road.querySelector(".road-line"), path = svg.querySelector("path");
    if (!path) return;
    const length = path.getTotalLength();
    // Prints you have already walked are solid, the ones ahead are faded
    const reached = Math.max(0, ...[...road.querySelectorAll(".done,.current")].map(node => parseFloat(node.style.top) + 38));
    let prints = "", side = 1;
    for (let s = 12; s < length - 6; s += 17, side = -side) {
      const a = path.getPointAtLength(s - 2), p = path.getPointAtLength(s), b = path.getPointAtLength(s + 2);
      const y = stretch(p.y, 52);
      if (y < 8) continue;
      const angle = Math.atan2((b.y - a.y) * K, b.x - a.x) * 180 / Math.PI;
      prints += `<g transform="translate(${p.x} ${y}) rotate(${angle}) translate(0 ${side * 8}) scale(1 ${side})" opacity="${p.y <= reached ? 1 : .35}">${FOOT}</g>`;
    }
    road.querySelectorAll(".road-node").forEach(node => node.style.top = stretch(parseFloat(node.style.top), 14) + "px");
    road.querySelectorAll(".road-friend").forEach(friend => friend.style.top = stretch(parseFloat(friend.style.top), 20) + "px");
    const height = parseFloat(road.style.height) * K;
    road.style.height = height + "px";
    svg.setAttribute("height", height);
    svg.setAttribute("viewBox", `0 0 300 ${height}`);
    svg.innerHTML = `<g style="fill:var(--tint)">${prints}</g>`;
  })).observe(map, {childList: true});
})();
