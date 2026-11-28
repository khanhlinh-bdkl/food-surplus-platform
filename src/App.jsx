
import React from 'react';
import './App.css';

const products = [
  {
    name: 'Assorted Pastries',
    bakery: 'Rohan Bakery',
    category: 'Pastries & Cakes',
    price: 120,
    original: 300,
    discount: '60% OFF',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700'
  },
  {
    name: 'Sourdough Bread',
    bakery: 'The Bread House',
    category: 'Bakery',
    price: 75,
    original: 150,
    discount: '50% OFF',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700'
  },
  {
    name: 'Blueberry Muffins',
    bakery: 'Riverside Bakery',
    category: 'Pastries & Cakes',
    price: 90,
    original: 150,
    discount: '40% OFF',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=700'
  },
  {
    name: 'Chocolate Chip Cookies',
    bakery: 'Sweet Bakes',
    category: 'Snacks',
    price: 65,
    original: 145,
    discount: '55% OFF',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700'
  }
];

const categories = ['All food', 'Bakery', 'Pastries & Cakes', 'Snacks', 'Groceries'];

function App() {
  const [selectedCategory, setSelectedCategory] = React.useState('All food');
   const filteredProducts = selectedCategory === 'All food' ? products : products.filter(product => product.category === selectedCategory);
  return (
    <div className="website">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">✦</span>
          Nourish<span>Net</span>
        </a>

        <nav className="nav-links">
          <a className="active" href="#">Home</a>
          <a href="#deals">Browse food</a>
          <a href="#businesses">For businesses</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <button className="search-button">⌕ <span>Search for food...</span></button>
          <button className="icon-button" aria-label="Shopping cart">🛒</button>
          <button className="login-button">Log in / Sign up</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">A BETTER WAY TO REDUCE FOOD WASTE</span>
            <h1>
              Good Food.<br />
              Less Waste.<br />
              <em>Greater Impact.</em>
            </h1>
            <p>
              Discover discounted surplus food from local businesses
              and help make a difference, one meal at a time.
            </p>
            <a className="primary-button" href="#deals">Explore food <span>→</span></a>
            <div className="hero-note">Good food deserves a second chance.</div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400"
              alt="Freshly baked bread and pastries"
            />
            <div className="discount-stamp">
              <small>Save up to</small>
              <strong>70%</strong>
              <small>on selected food</small>
            </div>
            <div className="image-caption">Fresh finds. Better prices.</div>
          </div>
        </section>

        <section className="benefits" id="about">
          <div className="benefit">
            <span className="benefit-icon green">♧</span>
            <div><strong>Reduce food waste</strong><small>Give surplus food a purpose</small></div>
          </div>
          <div className="benefit">
            <span className="benefit-icon maroon">%</span>
            <div><strong>Save money</strong><small>Get more for less</small></div>
          </div>
          <div className="benefit">
            <span className="benefit-icon green">✓</span>
            <div><strong>Food safety first</strong><small>Clear product information</small></div>
          </div>
          <div className="benefit">
            <span className="benefit-icon maroon">♡</span>
            <div><strong>Support local businesses</strong><small>Make a positive impact</small></div>
          </div>
        </section>

        <section className="deals-section" id="deals">
          <div className="section-heading">
            <div>
              <span className="eyebrow">GOOD FOOD, GREAT FINDS</span>
              <h2>Featured deals<span>.</span></h2>
            </div>
            <a href="#categories" className="view-all">View all deals →</a>
          </div>

          <div className="categories" id="categories">
            {categories.map((category) => (
              <button className={selectedCategory === category ? 'category selected' : 'category'} key={category} onClick={() => setSelectedCategory(category)}>
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="discount-label">{product.discount}</span>
                  <button className="heart-button" aria-label="Save item">♡</button>
                </div>
                <div className="product-info">
                  <span className="bakery-name">{product.bakery}</span>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <div className="prices">
                      <strong>₹{product.price}</strong>
                      <del>₹{product.original}</del>
                    </div>
                    <button className="add-button">Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="audience-section" id="businesses">
          <article className="audience-card business-card">
            <span className="audience-symbol">▤</span>
            <div>
              <span className="eyebrow">ARE YOU A FOOD BUSINESS?</span>
              <h2>Turn surplus into opportunity.</h2>
              <p>List your unsold food, set your price and recover some value.</p>
              <a href="#businesses" className="light-button">List your surplus →</a>
            </div>
          </article>

          <article className="audience-card buyer-card">
            <span className="audience-symbol">♡</span>
            <div>
              <span className="eyebrow">FOR BUYERS & ORGANISATIONS</span>
              <h2>Good food. Better prices.</h2>
              <p>Discover affordable surplus food for your organisation or business.</p>
              <a href="#deals" className="light-button">Explore listings →</a>
            </div>
          </article>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#">✦ Nourish<span style={{ color: "#FFFFFF" }}>Net</span></a>
        <p>Good food deserves a second chance.</p>
        <small>© 2026 NourishNet · A food surplus marketplace prototype</small>
      </footer>
    </div>
  );
}

export default App;
