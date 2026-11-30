import { DEFAULT_NOTICES } from "../data/school";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const NOTICES_CACHE_KEY = "hw_saket_cached_notices_v1";
const ADMIN_KEY_STORAGE = "hw_saket_admin_key_v1";

function apiUrl(path) {
  return API_BASE ? `${API_BASE}${path}` : path;
}

export function getSavedAdminKey() {
  return localStorage.getItem(ADMIN_KEY_STORAGE);
}

export function setSavedAdminKey(key) {
  localStorage.setItem(ADMIN_KEY_STORAGE, key);
}

export function clearSavedAdminKey() {
  localStorage.removeItem(ADMIN_KEY_STORAGE);
}

export async function fetchNotices() {
  try {
    const res = await fetch(apiUrl("/api/notices"));
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        localStorage.setItem(NOTICES_CACHE_KEY, JSON.stringify(data));
        return data;
      }
    }
  } catch (err) {
    console.warn("API unavailable, using cached/default notices:", err);
  }

  try {
    const cached = localStorage.getItem(NOTICES_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage error
  }
  return DEFAULT_NOTICES;
}

export async function publishNotice(payload, adminKey) {
  const res = await fetch(
    apiUrl(`/api/notices?key=${encodeURIComponent(adminKey)}`),
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify(payload),
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || `Failed to publish notice (${res.status})`);
  }
  return body;
}

export async function deleteNoticeById(id, adminKey) {
  const res = await fetch(
    apiUrl(`/api/notices/${id}?key=${encodeURIComponent(adminKey)}`),
    {
      method: "DELETE",
      headers: {
        "x-admin-key": adminKey,
      },
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || `Failed to delete notice (${res.status})`);
  }
  return body;
}

export async function submitAdmissionInquiry(payload) {
  const res = await fetch(apiUrl("/api/inquiries"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || "Failed to submit admission inquiry.");
  }
  return body;
}

export async function fetchInquiries(adminKey) {
  const res = await fetch(
    apiUrl(`/api/inquiries?key=${encodeURIComponent(adminKey)}`),
    {
      headers: { "x-admin-key": adminKey },
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return body;
}

export async function updateInquiryStatus(id, status, adminKey) {
  const res = await fetch(
    apiUrl(`/api/inquiries/${id}?key=${encodeURIComponent(adminKey)}`),
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey,
      },
      body: JSON.stringify({ status }),
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || "Failed to update inquiry status.");
  }
  return body;
}

export async function submitContactMessage(payload) {
  const res = await fetch(apiUrl("/api/contact"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || "Failed to send message.");
  }
  return body;
}

export async function fetchContactMessages(adminKey) {
  const res = await fetch(
    apiUrl(`/api/contact?key=${encodeURIComponent(adminKey)}`),
    {
      headers: { "x-admin-key": adminKey },
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return body;
}
