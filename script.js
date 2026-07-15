const input = document.getElementById("textInput");
const preview = document.getElementById("preview");
const lineHeightRange = document.getElementById("lineHeightRange");
const lineHeightValue = document.getElementById("lineHeightValue");
const widthRange = document.getElementById("widthRange");
const widthValue = document.getElementById("widthValue");
const sampleButtons = document.querySelectorAll("[data-sample]");
const defaultText = "오늘도 아주 작은 한 걸음부터 시작해봐요.";

function normalizeToken(token) {
  return token.toLowerCase().replace(/[^가-힣a-z0-9]/g, "");
}

function getImportantWords(text) {
  const tokens = text.match(/\s+|[^\s]+/g) || [];
  const counts = new Map();
  const importantKeywords = new Set([
    "오늘",
    "하루",
    "시작",
    "천천히",
    "마음",
    "조용한",
    "문장",
    "걸음",
    "방법",
    "중요",
    "느낌",
    "작은",
    "처음",
    "먼저",
    "가장",
    "조금",
    "부드럽게",
    "정리",
    "내려앉",
    "순간"
  ]);
  const stopWords = new Set(["이", "그", "저", "것", "수", "때", "더", "좀", "한", "은", "는", "이", "가", "을", "를", "도", "와", "의", "과", "다", "고", "며", "며", "요"]);

  tokens.forEach((token) => {
    if (/^\s+$/.test(token)) return;
    const normalized = normalizeToken(token);
    if (!normalized) return;
    counts.set(normalized, (counts.get(normalized) || 0) + 1);
  });

  const important = new Set();
  tokens.forEach((token) => {
    if (/^\s+$/.test(token)) return;
    const normalized = normalizeToken(token);
    if (!normalized) return;

    if (importantKeywords.has(normalized) || (counts.get(normalized) > 1 && normalized.length >= 2 && !stopWords.has(normalized))) {
      important.add(normalized);
    }
  });

  return important;
}

function renderPreview(text) {
  const baseText = (text || "").trim();
  const safeText = baseText ? baseText : defaultText;
  const firstChar = safeText.charAt(0);
  const restText = safeText.slice(1);
  const importantWords = getImportantWords(restText);

  preview.innerHTML = "";

  const dropcap = document.createElement("span");
  dropcap.className = "dropcap";
  dropcap.textContent = firstChar;
  preview.appendChild(dropcap);

  const rest = document.createElement("span");
  const tokens = restText.match(/\s+|[^\s]+/g) || [];
  const htmlParts = tokens.map((token) => {
    if (/^\s+$/.test(token)) return token;
    const normalized = normalizeToken(token);
    if (!normalized) return token;
    return importantWords.has(normalized) ? `<strong class="emphasis">${token}</strong>` : token;
  });
  rest.innerHTML = htmlParts.join("");
  preview.appendChild(rest);
}

function updateLineHeight() {
  const value = lineHeightRange.value;
  preview.style.lineHeight = value;
  lineHeightValue.textContent = value;
}

function updateWidth() {
  const value = widthRange.value;
  preview.style.maxWidth = `${value}%`;
  widthValue.textContent = `${value}%`;
}

input.value = defaultText;
renderPreview(defaultText);
updateLineHeight();
updateWidth();

input.addEventListener("input", (event) => {
  renderPreview(event.target.value);
});

lineHeightRange.addEventListener("input", () => {
  updateLineHeight();
});

widthRange.addEventListener("input", () => {
  updateWidth();
});

sampleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.sample;
    renderPreview(input.value);
    input.focus();
  });
});
