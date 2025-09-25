import React from "react";
import Header from "./Header"; // ✅ Import Header component
import "./products.css";
import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const productsData = [
  // Sweets
  {
    category: "Sweets",
    items: [
      { title: "Delicious Ladoo", desc: "Soft & fresh laddoos made with ghee & dry fruits.", img: "./images/sweets/bundi ladu.jpg" },
      { title: "Kaju Katli", desc: "Rich cashew sweet for special occasions.", img: "./images/sweets/kajukatli.jpg" },
      { title: "Sonpapdi", desc: "Traditional besan sonpapdi.", img: "./images/sweets/sonpapdi.jpg" },
      { title: "Jalebi", desc: "Delicate orange-hued Galebi.", img: "./images/sweets/galebi.jpg" },
      { title: "Mahisurpak", desc: "Flaky, sweet, and melt-in-mouth mahisurpak.", img: "./images/sweets/mahisurpak.jpg" },
      { title: "Karanji", desc: "Assorted Karanji.", img: "./images/sweets/karanji.jpg" },
      { title: "Barfi", desc: "Traditional milk-based barfi, creamy and soft.", img: "./images/sweets/barfi.jpg" },
      { title: "Gulab Jamun", desc: "Classic syrupy sweet dessert made with love.", img: "./images/sweets/gulabjam.jpg" },
      { title: "Rasgulla", desc: "Soft and spongy cheese-based sweet in syrup.", img: "./images/sweets/rasgulla.jpg" },
      { title: "Sweets Combo", desc: "Sweets combo every type of sweet.", img: "./images/sweets/sweets combo.jpg" },
    ],
  },
  // Namkeen
  {
    category: "Namkeen",
    items: [
      { title: "Spicy Chivda", desc: "Perfectly spiced for tea-time snacking.", img: "./images/namkeens/spicy chivda.jpg" },
      { title: "Farsan", desc: "Mixed farsan with balanced spices.", img: "./images/namkeens/farsan.jpg" },
      { title: "Spiced Peanuts", desc: "Crispy peanuts with mild spices.", img: "./images/namkeens/spicy pinutes.jpg" },
      { title: "Kharibundi", desc: "Classic kharibundi crunchy snack.", img: "./images/namkeens/kharibundi.jpg" },
      { title: "Papdi", desc: "Traditional South Indian papdi.", img: "./images/namkeens/papdi.jpg" },
      { title: "White Chivda", desc: "Crunchy fried mixture for snack lovers.", img: "./images/namkeens/white chivda.jpg" },
      { title: "Normal Shev", desc: "Small crunchy normal shev.", img: "./images/namkeens/normal shev.jpg" },
      { title: "Shev", desc: "Thick crispy, crunchy shev.", img: "./images/namkeens/shev.jpg" },
      { title: "Salty Peanuts", desc: "Crispy salty peanuts.", img: "./images/namkeens/salty pinutes.jpg" },
      { title: "Snack Combo", desc: "Snacks combo variety of namkeens.", img: "./images/namkeens/snacks combo.jpg" },
    ],
  },
];

const Products = () => {
  return (
    <div>
      {/* ===== REUSABLE HEADER ===== */}
      <Header />

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="products-preview" id="products">
        {productsData.map((category, idx) => (
          <div key={idx}>
            <h3 className="category-title">{category.category}</h3>
            <div className="product-grid">
              {category.items.map((item, index) => (
                <div className="product-card" key={index}>
                  <img src={item.img} alt={item.title} />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ===== FOOTER ===== */}
      <footer>
        <p>&copy; 2025 Mahadwar Mahila Gruhudyog. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Products;
