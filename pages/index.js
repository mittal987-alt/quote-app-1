import { useState, useEffect } from "react";

export default function Home() {
  const [quote, setQuote] = useState("Click the button to get a quote!");
  const [favorites, setFavorites] = useState([]);
  const [category, setCategory] = useState("");
  const [bgColor, setBgColor] = useState("#f5f5f5");
  const [quoteOfDay, setQuoteOfDay] = useState("");

  useEffect(() => {
    // Load favorites
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);

    // Quote of the day (changes daily)
    const allQuotes = [
      "The best way to get started is to quit talking and begin doing.",
      "Life is what happens when you're busy making other plans.",
      "Success is not in what you have, but who you are.",
      "I'm not lazy, I'm just on energy-saving mode."
    ];
    const today = new Date().getDate();
    setQuoteOfDay(allQuotes[today % allQuotes.length]);
  }, []);

  const getQuote = async () => {
    const res = await fetch(`/api/quotes${category ? `?category=${category}` : ""}`);
    const data = await res.json();
    setQuote(data.quote);

    // Change background color randomly
    const colors = ["#f5f5f5", "#ffe0b2", "#c8e6c9", "#bbdefb", "#f8bbd0"];
    setBgColor(colors[Math.floor(Math.random() * colors.length)]);
  };

  const saveFavorite = () => {
    if (!favorites.includes(quote)) {
      const updated = [...favorites, quote];
      setFavorites(updated);
      localStorage.setItem("favorites", JSON.stringify(updated));
    }
  };

  const copyQuote = () => {
    navigator.clipboard.writeText(quote);
    alert("Quote copied to clipboard!");
  };

  const tweetQuote = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quote)}`;
    window.open(url, "_blank");
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: bgColor, 
      padding: "40px", 
      textAlign: "center", 
      fontFamily: "Arial" 
    }}>
      <h1>📖 Ultimate Quote Generator</h1>

      <h2>🌞 Quote of the Day</h2>
      <p style={{ fontStyle: "italic" }}>{quoteOfDay}</p>

      <hr style={{ margin: "20px 0" }} />

      <h2>🎲 Random Quote</h2>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="motivation">Motivation</option>
        <option value="funny">Funny</option>
        <option value="life">Life</option>
        <option value="success">Success</option>
      </select>

      <p style={{ fontSize: "1.5rem", margin: "20px 0", minHeight: "60px" }}>
        {quote}
      </p>

      <button onClick={getQuote} style={{ margin: "5px" }}>Get Quote</button>
      <button onClick={saveFavorite} style={{ margin: "5px" }}>❤️ Save</button>
      <button onClick={copyQuote} style={{ margin: "5px" }}>📋 Copy</button>
      <button onClick={tweetQuote} style={{ margin: "5px" }}>🐦 Tweet</button>

      <h2 style={{ marginTop: "30px" }}>⭐ Favorite Quotes</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <ul style={{ textAlign: "left", display: "inline-block", maxWidth: "500px" }}>
          {favorites.map((q, i) => (
            <li key={i} style={{ marginBottom: "10px" }}>{q}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
