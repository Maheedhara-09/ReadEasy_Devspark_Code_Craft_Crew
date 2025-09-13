// --- Text to Speech ---
function speakText() {
    const text = document.getElementById("inputText").value;
    const rate = parseFloat(document.getElementById("speechRate").value); 
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-GB"; // British accent
    utter.rate=rate;
    speechSynthesis.speak(utter);
  }
  
  // --- Simplify Text ---
  function simplifyText() {
    const input = document.getElementById("inputText").value;
    const simple = input
      .replace(/\butilize\b/gi, "use")
      .replace(/\bcommence\b/gi, "start")
      .replace(/\bterminate\b/gi, "end");
    document.getElementById("simplifiedOutput").innerText = simple;
  }
  
  // --- Toggle Font ---
  function toggleFont() {
    const box = document.getElementById("inputText");
    if (box.style.fontFamily === "OpenDyslexic") {
      box.style.fontFamily = "Comic Sans MS";
    } else {
      box.style.fontFamily = "OpenDyslexic, Comic Sans MS";
    }
  }
  
  // --- Speech to Text ---
  function startSTT() {
    const resultBox = document.getElementById("speechResult");
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-GB"; // British
    recognition.start();
  
    recognition.onresult = (event) => {
      resultBox.value = event.results[0][0].transcript;
    };
  }
  
  // --- OCR (Image to Text) ---
  function processImage() {
    const file = document.getElementById("imageInput").files[0];
    if (!file) return alert("Please select an image!");
    
    Tesseract.recognize(file, "eng").then(({ data: { text } }) => {
      document.getElementById("ocrOutput").innerText = text;
    });
  }
  