import { useState } from 'react'
import BlogCard from './components/BlogCard'
import CategoryFilter from './components/CategoryFilter'
import { posts } from './data/posts'
import { categories } from './data/posts'

function App() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredPosts = activeCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === activeCategory)

  return (
    <div className="App">
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <i className="fas fa-blog"></i>
              TechInsights
            </div>
            <div className="search-bar">
              <input type="text" placeholder="Search articles..." />
              <i className="fas fa-search"></i>
            </div>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>Latest Tech Insights</h1>
          <p>Discover the newest trends, tutorials, and innovations in the world of technology</p>
        </div>
      </section>

      <div className="container">
        <CategoryFilter 
          categories={categories} 
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        <div className="blog-grid">
          {filteredPosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About TechInsights</h3>
            <p>We provide the latest news and insights about technology, programming, and digital innovation.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Categories</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Newsletter</h3>
            <p>Subscribe to our newsletter to get the latest updates directly in your inbox.</p>
            <form>
              <input type="email" placeholder="Your email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 TechInsights Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default App