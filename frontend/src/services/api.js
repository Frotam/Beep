const API_BASE_URL = "http://localhost:5000/api";

// Helper function to get auth token
function getAuthToken() {
  return localStorage.getItem("token");
}

// Helper function to make authenticated requests
async function makeAuthRequest(endpoint, options = {}) {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

// Session management
export function saveSession(token, actor) {
  localStorage.setItem("token", token);
  localStorage.setItem("actor", JSON.stringify(actor));
}

// Company APIs
export async function companyRegister({ name, email, password }) {
  const response = await fetch(`${API_BASE_URL}/company/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Registration failed");
  }

  return response.json();
}

export async function companyLogin({ email, password }) {
  const response = await fetch(`${API_BASE_URL}/company/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }

  const data = await response.json();
  saveSession(data.token, { role: "company", ...data.company });
  return data;
}

export async function getCompanyInfo() {
  return makeAuthRequest("/company/me");
}

export async function addEmployee({ companyId, name, phoneNumber }) {
  return makeAuthRequest(`/company/${companyId}/employees`, {
    method: "POST",
    body: JSON.stringify({ name, phoneNumber }),
  });
}

// Employee APIs
export async function employeeLogin({ companyRegistrationNumber, email, password }) {
  const response = await fetch(`${API_BASE_URL}/company/employee/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ companyRegistrationNumber, email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }

  const data = await response.json();
  saveSession(data.token, { role: "employee", ...data.employee });
  return data;
}

export async function employeeMe() {
  return makeAuthRequest("/company/employee/me");
}

// Query APIs
export async function getUnsolvedQueries() {
  return makeAuthRequest("/queries/unsolved");
}

export async function getAllQueries() {
  return makeAuthRequest("/queries/all");
}

export async function closeQuery(queryId) {
  return makeAuthRequest(`/queries/${queryId}/close`, {
    method: "PATCH",
  });
}

export async function getQueryDetails(queryId) {
  return makeAuthRequest(`/queries/${queryId}`);
}

export async function createQuery(queryData) {
  return makeAuthRequest("/queries", {
    method: "POST",
    body: JSON.stringify(queryData),
  });
}

// Utility functions
export function getActor() {
  try {
    return JSON.parse(localStorage.getItem("actor") || "null");
  } catch (error) {
    console.error("Error parsing actor:", error);
    return null;
  }
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("actor");
}

export function isAuthenticated() {
  return !!getAuthToken();
}

