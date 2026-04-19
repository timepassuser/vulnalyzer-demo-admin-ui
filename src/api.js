import axios from "axios";

const apiBase = window.ADMIN_API_BASE || "http://localhost:3000";

export async function fetchAuditEvents(userId) {
  const response = await axios.get(`${apiBase}/admin/audit-events`, {
    params: {
      userId
    },
    timeout: 3000,
    maxRedirects: 5
  });

  return response.data;
}

export async function fetchUserDetails(userId) {
  // Demo vulnerability: user-controlled path segment reaches an axios request.
  const response = await axios.get(`${apiBase}/admin/users/${userId}`, {
    timeout: 3000
  });

  return response.data;
}
