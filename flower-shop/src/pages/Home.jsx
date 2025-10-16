import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/Home.css"; // Go up one folder from pages to src, then into css


function Home() {
  const [userName, setUserName] = useState("");

  // 🌸 Flower categories
  const categories = [
    { name: "Roses", slug: "roses" },
    { name: "Tulips", slug: "tulips" },
    { name: "Lilies", slug: "lilies" },
    { name: "Orchids", slug: "orchids" },
  ];

  // 🌼 Get user name from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.FullName) {
      setUserName(user.FullName);
    }
  }, []);

  return (
    <div className="home">
      {/* 🌷 Hero Section */}
      <section className="hero">
        <div className="hero-content">
          {userName ? (
            <h1>Welcome, {userName}! 🌸</h1>
          ) : (
            <h1>Welcome to Bloom & Bliss 🌺</h1>
          )}
          <p>Fresh flowers that brighten your day and fill your home with fragrance</p>
          <Link to="/products">
            <button className="shop-btn">Shop Now</button>
          </Link>
        </div>
      </section>

      {/* 🌻 Featured Products */}
      <section className="featured">
        <h2>Featured Flowers</h2>
        <div className="featured-list">
          <div className="card">
            <img src="/images/rose.jpg" alt="Red Roses" />
            <h3>Red Roses</h3>
            <p>₹499 / bouquet</p>
          </div>
          <div className="card">
            <img src="/images/tulip.jpg" alt="Tulips" />
            <h3>Tulips</h3>
            <p>₹599 / bunch</p>
          </div>
          <div className="card">
            <img src="/images/lily.jpg" alt="Lilies" />
            <h3>White Lilies</h3>
            <p>₹699 / bouquet</p>
          </div>
          <div className="card">
            <img src="/images/orchid.jpg" alt="Orchids" />
            <h3>Orchids</h3>
            <p>₹899 / bouquet</p>
          </div>
        </div>
      </section>

      {/* 🌼 Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-list">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products/${cat.slug}`}
              className="category"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
