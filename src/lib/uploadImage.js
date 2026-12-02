import { API_URL, getToken } from "@/lib/api";

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Uploads an image file to the FundPulse server, which stores it in MongoDB.
// Returns a fully-qualified URL that can be used directly in <img src>.
export async function uploadImage(file) {
  if (!file) throw new Error("No file selected.");
  const data = await readFileAsBase64(file);
  const token = getToken();
  const res = await fetch(`${API_URL}/api/images`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      filename: file.name,
      contentType: file.type || "image/jpeg",
      data,
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error || `Upload failed (${res.status})`);
  return `${API_URL}${json.url}`;
}