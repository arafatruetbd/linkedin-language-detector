let lastUrl = location.href;
let lastJobText = "";
let observer = null;

// Detect LinkedIn SPA navigation (job switching)
setInterval(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    waitForJobAndAnalyze();
  }
}, 1000);

function waitForJobAndAnalyze() {
  const jobContainer = document.querySelector(
    ".jobs-description-content__text, .jobs-box__html-content"
  );

  if (jobContainer) {
    analyzeJob(jobContainer.innerText.toLowerCase());
  } else {
    // try again until loaded
    setTimeout(waitForJobAndAnalyze, 800);
  }
}

function analyzeJob(text) {
  if (!text) return;

  const normalized = text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/-/g, " ")   // remove hyphen joins
    .replace(/\s+/g, " "); // normalize spaces

  if (normalized === lastJobText) return;
  lastJobText = normalized;

  const result = detectLanguage(normalized);
  showBadge(result);

  console.log("Language detected:", result.label);
}

function detectLanguage(text) {

  const germanRequiredPattern =
    /\b(deutschkenntnisse|deutsch\s+kenntnisse|deutsch\s+und\s+englischkenntnisse|sehr\s+gut(e)?\s+deutsch|gut(e)?\s+deutsch|verhandlungssicher(e|es)?\s+deutsch|fliessend\s+deutsch|deutsch\s+in\s+wort\s+und\s+schrift|sprachkenntnisse\s+deutsch|fluent\s+german|german\s+required|must\s+speak\s+german)\b/;

  const englishRequiredPattern =
    /\b(englischkenntnisse|fluent\s+in\s+english|business\s+english|english\s+required|must\s+speak\s+english)\b/;

  const germanRequired = germanRequiredPattern.test(text);
  const englishRequired = englishRequiredPattern.test(text);

  if (germanRequired && englishRequired)
    return { label: "German & English Required", color: "#8e24aa" };

  if (germanRequired)
    return { label: "German Required", color: "#d93025" };

  if (englishRequired)
    return { label: "English Required", color: "#1a73e8" };

  return { label: "No Language Mentioned", color: "#5f6368" };
}

function showBadge(result) {
  let badge = document.getElementById("language-detector-badge");

  if (!badge) {
    badge = document.createElement("div");
    badge.id = "language-detector-badge";
    document.body.appendChild(badge);
  }

  badge.innerText = result.label;
  badge.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    padding: 12px 18px;
    font-size: 14px;
    color: white;
    border-radius: 10px;
    font-weight: bold;
    z-index: 9999;
    background:${result.color};
    box-shadow:0 4px 12px rgba(0,0,0,0.2);
  `;
}

// initial run
waitForJobAndAnalyze();