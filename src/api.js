const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

async function fetchJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`API request failed: ${response.status} ${response.statusText} ${details}`);
  }

  return response.json();
}

function parseErrorMessage(error) {
  const fallback = 'Request failed';
  if (!(error instanceof Error)) return fallback;

  const statusTextMatch = error.message.match(/API request failed:\s+\d+\s+[^ ]+\s+(.*)$/);
  if (!statusTextMatch) return error.message;

  const rawDetails = statusTextMatch[1];
  try {
    const parsed = JSON.parse(rawDetails);
    if (typeof parsed?.detail === 'string') return parsed.detail;
  } catch {
    return rawDetails || fallback;
  }

  return rawDetails || fallback;
}

export const getServices = () => fetchJson('/services/');
export const getDoctors = () => fetchJson('/doctors/');
export const getNews = () => fetchJson('/news/');
export const getTestimonials = () => fetchJson('/testimonials/');
export const createAppointment = (payload) => fetchJson('/appointments/', {
  method: 'POST',
  body: JSON.stringify(payload),
});
export const submitContact = (payload) => fetchJson('/contact/', {
  method: 'POST',
  body: JSON.stringify(payload),
});

export const signupUser = (payload) => fetchJson('/auth/signup', {
  method: 'POST',
  body: JSON.stringify(payload),
});

export const loginUser = (payload) => fetchJson('/auth/login', {
  method: 'POST',
  body: JSON.stringify(payload),
});

export const getCurrentUser = (token) => fetchJson('/auth/me', {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export { parseErrorMessage };
