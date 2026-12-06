/**
 * Interactive Execution Score Simulator & Accessible Drawer Controller for POW Deck.
 */

export function computeExecutionScore({ velocity, complexity, consistency, reliability, breadth }) {
  const clamp = (v) => Math.min(100, Math.max(0, Number(v) || 0));
  const weighted =
    clamp(velocity) * 0.25 +
    clamp(complexity) * 0.25 +
    clamp(consistency) * 0.2 +
    clamp(reliability) * 0.15 +
    clamp(breadth) * 0.15;
  const score = Math.round(weighted * 10) / 10;
  const tier =
    score >= 90 ? "Top 1% — Principal" : score >= 80 ? "Top 5% — Staff" : score >= 65 ? "Top 20% — Senior" : "Core Builder";
  return { score, tier };
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    // 1. Sync ARIA on hamburger & drawer
    const ham = document.getElementById("ham");
    const nav = document.getElementById("nav");
    if (ham && nav) {
      ham.setAttribute("aria-controls", "nav");
      ham.setAttribute("aria-expanded", "false");
      nav.setAttribute("role", "dialog");
      nav.setAttribute("aria-modal", "true");
      nav.setAttribute("aria-label", "Pitch deck sections");
      ham.addEventListener("click", () => {
        const open = nav.classList.contains("open");
        ham.setAttribute("aria-expanded", String(open));
      });
    }

    // 2. Fix tall-section active nav tracking using center-viewport rootMargin & threshold: 0
    const sections = [...document.querySelectorAll("section[id]")];
    if (sections.length > 0 && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              document.querySelectorAll("#nav a").forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
              });
            }
          }
        },
        { threshold: 0, rootMargin: "-40% 0px -40% 0px" }
      );
      sections.forEach((s) => obs.observe(s));
    }

    // 3. Interactive Execution Score Simulator injected before footer
    const sim = document.createElement("section");
    sim.className = "pow-simulator";
    sim.setAttribute("aria-label", "Interactive Execution Score Simulator");
    sim.innerHTML = `
      <h3>Interactive Execution Score Simulator</h3>
      <div class="pow-sim-grid">
        <label>Velocity (25%): <strong id="vVal">78</strong><input type="range" id="sVel" min="0" max="100" value="78" /></label>
        <label>Complexity (25%): <strong id="cVal">91</strong><input type="range" id="sComp" min="0" max="100" value="91" /></label>
        <label>Consistency (20%): <strong id="conVal">65</strong><input type="range" id="sCons" min="0" max="100" value="65" /></label>
        <label>Reliability (15%): <strong id="rVal">84</strong><input type="range" id="sRel" min="0" max="100" value="84" /></label>
        <label>Breadth (15%): <strong id="bVal">53</strong><input type="range" id="sBr" min="0" max="100" value="53" /></label>
      </div>
      <div class="pow-sim-output">
        <div>
          <span>Composite Execution Score:</span>
          <span id="powComposite" class="pow-score-pill">75.8</span>
          <span id="powTier" style="margin-left:0.65rem;color:#cbd5e1;font-size:0.9rem;"></span>
        </div>
        <button type="button" id="printDeckBtn" style="padding:0.55rem 1rem;border-radius:8px;border:none;background:#f59e0b;color:#0a0a0f;font-weight:700;cursor:pointer;">Export PDF / Print Deck</button>
      </div>
    `;
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(sim, footer);
    else document.body.appendChild(sim);

    const ids = [
      ["sVel", "vVal"],
      ["sComp", "cVal"],
      ["sCons", "conVal"],
      ["sRel", "rVal"],
      ["sBr", "bVal"],
    ];
    const updateScore = () => {
      ids.forEach(([inId, outId]) => {
        document.getElementById(outId).textContent = document.getElementById(inId).value;
      });
      const { score, tier } = computeExecutionScore({
        velocity: document.getElementById("sVel").value,
        complexity: document.getElementById("sComp").value,
        consistency: document.getElementById("sCons").value,
        reliability: document.getElementById("sRel").value,
        breadth: document.getElementById("sBr").value,
      });
      document.getElementById("powComposite").textContent = String(score);
      document.getElementById("powTier").textContent = tier;
    };
    ids.forEach(([inId]) => document.getElementById(inId).addEventListener("input", updateScore));
    document.getElementById("printDeckBtn").addEventListener("click", () => window.print());
    updateScore();
  });
}
