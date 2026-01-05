const express = require("express");
const cors = require("cors");
require("dotenv").config();

const groundwaterData = require("./groundwater.json");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= MAIN VOICE ENDPOINT ================= */

app.post("/api/voice", (req, res) => {
  const { text, state } = req.body;
  const lowerText = text.toLowerCase();

  let reply = "దయచేసి మళ్ళీ ప్రయత్నించండి";

  /* -------- Groundwater Status -------- */
  if (lowerText.includes("నీటి") || lowerText.includes("groundwater")) {
    const gw = groundwaterData[state];
    reply = `మీ ప్రాంతంలో భూగర్భ జల స్థాయి ${gw.level}. ${gw.recharge}`;
  }

  /* -------- Combined Crop Suggestion -------- */
  else if (lowerText.includes("వరి") || lowerText.includes("rice")) {
    const gw = groundwaterData[state];
    reply = `వరి పంటకు తక్కువ నీటితో సరిపోయే కలిపి పంటలు: ${gw.combinedCrops.rice}`;
  }

  else if (lowerText.includes("గోధుమ") || lowerText.includes("wheat")) {
    const gw = groundwaterData[state];
    reply = `గోధుమ పంటకు సరిపోయే కలిపి పంటలు: ${gw.combinedCrops.wheat}`;
  }

  /* -------- Farmer → Consumer Store -------- */
  else if (
    lowerText.includes("అమ్మ") ||
    lowerText.includes("sell") ||
    lowerText.includes("store")
  ) {
    reply =
      "మీ పంటను నేరుగా వినియోగదారులకు అమ్మే విధానం ప్రారంభించబడింది. ధరను నిర్ణయించండి మరియు పంట వివరాలు నమోదు చేయండి.";
  }

  /* -------- Market Prices -------- */
  else if (lowerText.includes("ధర") || lowerText.includes("price")) {
    reply = "ఈ రోజు టమాట ధర కిలోకు 40 రూపాయలు, వరి ధర క్వింటాలుకు 2100 రూపాయలు";
  }

  /* -------- Crop Advisory -------- */
  else if (lowerText.includes("ఏ పంట") || lowerText.includes("crop")) {
    reply = "ఈ కాలంలో వరి మరియు పప్పుదినుసులు మీ ప్రాంతానికి అనుకూలం";
  }

  /* -------- Farmer News -------- */
  else if (lowerText.includes("వార్త") || lowerText.includes("news")) {
    reply =
      "రైతుల కోసం ప్రభుత్వం కొత్త పంట భీమా పథకం ప్రకటించింది. ఈ వారం వర్షాలు కురిసే అవకాశం ఉంది.";
  }

  res.json({ reply });
});

/* ================= SERVER START ================= */

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
