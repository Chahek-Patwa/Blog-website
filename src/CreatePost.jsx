import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "./api";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    try {
      await createPost({
        title,
        content,
        authorUsername: user?.username || "Anonymous",
        createdAt: new Date().toISOString(),
      });

      // ✅ go back to home
      navigate("/");
    } catch (err) {
      alert("Error creating post");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <button type="submit">Publish</button>
    </form>
  );
}