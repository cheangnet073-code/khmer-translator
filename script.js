const sourceLangEl = document.getElementById("sourceLang");
const sourceTextEl = document.getElementById("sourceText");
const translateBtnEl = document.getElementById("translateBtn");
const resultTextEl = document.getElementById("resultText");

// បង្កើតប៊ូតុង Copy ដោយស្វ័យប្រវត្តិក្រោមប្រអប់លទ្ធផល
const copyBtnEl = document.createElement("button");
copyBtnEl.type = "button";
copyBtnEl.textContent = "ចម្លងលទ្ធផល (Copy)";
copyBtnEl.style.marginTop = "10px";
copyBtnEl.style.backgroundColor = "#0f766e";
resultTextEl.insertAdjacentElement("afterend", copyBtnEl);

translateBtnEl.addEventListener("click", async () => {
  const text = sourceTextEl.value.trim();
  const sourceLang = sourceLangEl.value;
  const targetLang = "km";

  if (!text) {
    resultTextEl.textContent = "សូមបញ្ចូលអត្ថបទជាមុនសិន។";
    return;
  }

  resultTextEl.textContent = "កំពុងបកប្រែ...";
  translateBtnEl.disabled = true;

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("មិនអាចភ្ជាប់ទៅកាន់សេវាកម្មបកប្រែបានទេ");
    }

    const data = await response.json();
    resultTextEl.textContent = data.responseData.translatedText || "មិនមានលទ្ធផល";
  } catch (error) {
    resultTextEl.textContent = `មានបញ្ហា៖ ${error.message}`;
  } finally {
    translateBtnEl.disabled = false;
  }
});

copyBtnEl.addEventListener("click", async () => {
  const output = resultTextEl.textContent.trim();
  if (!output || output.startsWith("លទ្ធផលនឹងបង្ហាញ") || output.startsWith("កំពុងបកប្រែ")) {
    return;
  }

  try {
    await navigator.clipboard.writeText(output);
    const oldText = copyBtnEl.textContent;
    copyBtnEl.textContent = "បានចម្លងរួចរាល់!";
    setTimeout(() => {
      copyBtnEl.textContent = oldText;
    }, 1500);
  } catch {
    resultTextEl.textContent = "មិនអាចចម្លងដោយស្វ័យប្រវត្តិបាន សូមចម្លងដោយដៃ។";
  }
});
