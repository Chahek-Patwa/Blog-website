const BASE_URL = "http://13.234.240.105:8080/api";

const getHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// ================= AUTH =================

// Register
export const registerUser = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });

  // ✅ FIX: backend might return TEXT, not JSON
  const text = await res.text();

  if (!res.ok) throw new Error(text || "Registration failed");

  try {
    return JSON.parse(text);
  } catch {
    return { message: text }; // fallback
  }
};

// Login
export const loginUser = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });

  const text = await res.text();

  if (!res.ok) throw new Error(text || "Login failed");

  try {
    return JSON.parse(text);
  } catch {
    return { token: text }; // fallback if only token returned
  }
};

// ================= POSTS =================

// Get all posts
export const getAllPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error("Failed to fetch posts");

  const data = await res.json();

  // ✅ ALWAYS RETURN ARRAY
  return Array.isArray(data) ? data : [];
};

// Get post by ID
export const getPostById = async (id) => {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "GET",
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error("Failed to fetch post");

  return res.json();
};

// Create post
export const createPost = async (data) => {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create post");

  return res.json();
};

// Delete post
export const deletePost = async (id) => {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error("Failed to delete post");

  return true;
};