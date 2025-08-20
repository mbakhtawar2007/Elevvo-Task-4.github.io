import '../Css/BlogCard.css'

function BlogCard({ post }) {
  const categoryMap = {
    webdev: "Web Development",
    ai: "Artificial Intelligence",
    cloud: "Cloud Computing",
    cybersecurity: "Cybersecurity"
  };
  
  return (
    <div className="blog-card" data-category={post.category}>
      <div className="card-image">
        <img src={post.image} alt={post.title} />
      </div>
      <div className="card-content">
        <span className="card-category">{categoryMap[post.category]}</span>
        <h3 className="card-title">{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-footer">
          <div className="author">
            <img src={post.author.avatar} alt={post.author.name} />
            <div>
              <div className="author-name">{post.author.name}</div>
              <div className="date">{post.date}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogCard