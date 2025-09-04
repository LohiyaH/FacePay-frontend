// detect environment (Netlify/Render vs localhost)
let backendBase;
if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
  backendBase = "http://localhost:8000";        // dev
} else {
  backendBase = "https://your-backend.onrender.com"; // update after deploy
}

const video = document.getElementById("video");
const userId = "user123";  // static demo user

// start webcam
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => video.srcObject = stream)
  .catch(err => console.error("Camera error", err));

function captureImage() {
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  return new Promise(resolve => canvas.toBlob(resolve, "image/jpeg"));
}

async function enroll() {
  const blob = await captureImage();
  const form = new FormData();
  form.append("user_id", userId);
  form.append("file", blob, "face.jpg");

  const resp = await fetch(`${backendBase}/enroll`, { method: "POST", body: form });
  const data = await resp.json();
  document.getElementById("result").innerText = "Enroll: " + JSON.stringify(data);
}

async function verify() {
  const blob = await captureImage();
  const form = new FormData();
  form.append("user_id", userId);
  form.append("file", blob, "face.jpg");

  const resp = await fetch(`${backendBase}/verify`, { method: "POST", body: form });
  const data = await resp.json();
  document.getElementById("result").innerText = "Verify: " + JSON.stringify(data);
}
