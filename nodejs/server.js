require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const fetch = require("node-fetch");
const jwt = require("jsonwebtoken");

const PORT = process.env.PORT || 9000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/**
 * Basic health check
 */
app.get("/", (req, res) => {
  res.json({ message: "Hello from VideoSDK Node.js API server" });
});

/**
 * Generate VideoSDK token
 * required env:
 *  - VIDEOSDK_API_KEY
 *  - VIDEOSDK_SECRET_KEY
 */
app.post("/get-token", (req, res) => {
  const API_KEY = process.env.VIDEOSDK_API_KEY;
  const SECRET_KEY = process.env.VIDEOSDK_SECRET_KEY;

  if (!API_KEY || !SECRET_KEY) {
    return res.status(500).json({
      error: "Missing VIDEOSDK_API_KEY or VIDEOSDK_SECRET_KEY in environment",
    });
  }

  const { roomId, peerId } = req.body || {};

  const payload = {
    apikey: API_KEY,
    permissions: ["allow_join", "allow_mod"],
  };

  // optional parameters support for room based token
  if (roomId || peerId) {
    payload.version = 2;
    payload.roles = ["rtc"];
  }
  if (roomId) payload.roomId = roomId;
  if (peerId) payload.participantId = peerId;

  const token = jwt.sign(payload, SECRET_KEY, {
    expiresIn: "10m",
    algorithm: "HS256",
  });

  return res.json({ token });
});

/**
 * Create meeting room
 */
app.post("/create-meeting", async (req, res) => {
  const { token, region } = req.body;

  if (!token) {
    return res.status(400).json({ error: "token is required" });
  }

  try {
    const response = await fetch(`${process.env.VIDEOSDK_API_ENDPOINT}/rooms`, {
      method: "POST",
      headers: { Authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({ region }),
    });

    return res.json(await response.json());
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to create meeting" });
  }
});

/**
 * Validate meeting room ID
 */
app.post("/validate-meeting/:meetingId", async (req, res) => {
  const { token } = req.body;
  const { meetingId } = req.params;

  if (!token) {
    return res.status(400).json({ error: "token is required" });
  }

  try {
    const response = await fetch(
      `${process.env.VIDEOSDK_API_ENDPOINT}/rooms/validate/${meetingId}`,
      {
        method: "GET",
        headers: { Authorization: token },
      }
    );

    return res.json(await response.json());
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to validate meeting" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
