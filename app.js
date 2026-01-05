// ================= LOCATION & LANGUAGE =================

let userState = "";
let userLanguage = "en-IN";

const stateLanguageMap = {
  "Andhra Pradesh": "te-IN",
  "Telangana": "te-IN",
  "Tamil Nadu": "ta-IN",
  "Karnataka": "kn-IN",
  "Maharashtra": "mr-IN",
  "West Bengal": "bn-IN",
  "Kerala": "ml-IN",
  "India": "hi-IN"
};

navigator.geolocation.getCurrentPosition(
  () => {
    userState = "Andhra Pradesh"; // hackathon-safe mock
    userLanguage = stateLanguageMap[userState];
    document.getElementById("location").innerText =
      `📍 ${userState} | Language auto-selected`;
  },
  () => {
    document.getElementById("location").innerText =
      "📍 Location permission required";
  }
);

// ================= SPEECH RECOGNITION =================

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.interimResults = false;

document.getElementById("micBtn").onclick = () => {
  recognition.lang = userLanguage;
  recognition.start();
};

recognition.onresult = (event) => {
  const speechText = event.results[0][0].transcript;
  sendToBackend(speechText);
};

// ================= BACKEND COMMUNICATION =================
// Backend will support:
// - Farmer → Consumer crop selling
// - Combined crop suggestions
// - Groundwater advisory
// - Farmer-only news

const BACKEND_URL = "http://localhost:5000/api/voice";

async function sendToBackend(text) {
  document.getElementById("responseText").innerText = "Processing...";

  try {
    const res = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        language: userLanguage,
        state: userState
      })
    });

    const data = await res.json();
    showResponse(data.reply);
    speak(data.reply);
  } catch {
    document.getElementById("responseText").innerText =
      "Backend not connected yet (will be fixed in Step 2)";
  }
}

// ================= TEXT TO SPEECH =================

function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = userLanguage;
  window.speechSynthesis.speak(msg);
}

// ================= DISPLAY =================

function showResponse(text) {
  document.getElementById("responseText").innerText = text;
}
