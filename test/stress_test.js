import http from "k6/http";
import { check } from "k6";

// --- Config ---
const BASE_URL = "http://localhost:3001"; // Your notifier server URL
const AUTH_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzQ1OTk1MzY2LCJleHAiOjE3NTQ2MzUzNjZ9.W1Am1qPJ_UePkhzNc6sw0HoITwaunQqIsBMiVSLc7Kk";

const TARGET_VUS = 10000;

// --- K6 Options ---
export const options = {
  vus: TARGET_VUS,
  thresholds: {
    http_req_failed: ["rate<0.01"], // < 1% failures
    http_req_duration: ["p(95)<1000"], // 95% under 500ms
  },
  stages: [
    { duration: "100s", target: 450 }, // Stage 1
    { duration: "100s", target: 1000 }, // Stage 2
    { duration: "100s", target: 5000 }, // Stage 3
  ],
};

function generateRandomString(n) {
  const charset =
    "abcdefghijklmnopqrstvwxyzABCDEFGHIJKLMNOPQRSTVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < n; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    result += charset[randomIndex];
  }
  return result;
}

// --- Main Function ---
export default function () {
  const url = `${BASE_URL}/api/v1/send`;

  const name = generateRandomString(20);
  const from = `${generateRandomString(10)}@${generateRandomString(6)}.com`;
  const to = `${generateRandomString(10)}@${generateRandomString(6)}.com`;

  const payload = JSON.stringify({
    type: "email",
    templateId: 20,
    params: {
      name: name,
    },
    data: {
      senderId: from,
      recieverId: to,
      subject: generateRandomString(100),
    },
  });

  const headers = {
    "Content-Type": "application/json",
    Authorization: AUTH_TOKEN,
  };

  const res = http.post(url, payload, { headers });

  check(res, {
    "is status 200": (r) => r.status === 200,
  });
}
