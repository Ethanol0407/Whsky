import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      tags: ["Financial Boundaries", "Dishonesty"],
      content: "She asked me for $500 after the second date 🚩.",
      reactions: { respect: 3, relatable: 5, lol: 1, advice: 2 },
      created_at: "2h ago",
    },
    {
      id: 2,
      tags: ["Ghosting"],
      content: "Disappeared after a month of talking daily.",
      reactions: { respect: 1, relatable: 4, lol: 0, advice: 3 },
      created_at: "5h ago",
    },
  ]);

  const [newContent, setNewContent] = useState("");
  const [newTags, setNewTags] = useState("");

  const addPost = () => {
    if (!newContent) return;
    const newPost = {
      id: posts.length + 1,
      tags: newTags ? newTags.split(",").map((t) => t.trim()) : [],
      content: newContent,
      reactions: { respect: 0, relatable: 0, lol: 0, advice: 0 },
      created_at: "just now",
    };
    setPosts([newPost, ...posts]);
    setNewContent("");
    setNewTags("");
  };

  const addReaction = (id, type) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? {
              ...post,
              reactions: {
                ...post.reactions,
                [type]: post.reactions[type] + 1,
              },
            }
          : post
      )
    );
  };

  return (
    <div className="container">
      <header>
        <h1>🥃 Whsky (Prototype)</h1>
      </header>

      <section className="composer">
        <textarea
          placeholder="Focus on the behavior, not the person..."
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
        />
        <input
          placeholder="Tags (comma separated)"
          value={newTags}
          onChange={(e) => setNewTags(e.target.value)}
        />
        <button onClick={addPost} className="post-btn">Post Anonymously</button>
        <p className="note">🚫 No names, photos, or identifying details.</p>
      </section>

      <section className="feed">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="tags">
              {post.tags.map((tag, i) => (
                <span key={i} className="tag">🚩 {tag}</span>
              ))}
            </div>
            <p className="content">{post.content}</p>
            <div className="reactions">
              <button onClick={() => addReaction(post.id, "respect")}>🙏 {post.reactions.respect}</button>
              <button onClick={() => addReaction(post.id, "relatable")}>🤝 {post.reactions.relatable}</button>
              <button onClick={() => addReaction(post.id, "lol")}>😂 {post.reactions.lol}</button>
              <button onClick={() => addReaction(post.id, "advice")}>💡 {post.reactions.advice}</button>
            </div>
            <div className="meta">
              <span className="time">{post.created_at}</span>
              <button className="report">Report</button>
            </div>
          </article>
        ))}
      </section>

      <footer className="policy">
        <h3>Community Rules</h3>
        <ul>
          <li>🚫 No names, photos, or contact info.</li>
          <li>🚫 No harassment or threats.</li>
          <li>✅ Share behaviors and lessons only.</li>
        </ul>
      </footer>
    </div>
  );
}
