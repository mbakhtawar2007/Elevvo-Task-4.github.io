import '../Css/CategoryFilter.css'

function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="category-filter">
      {categories.map(category => (
        <button
          key={category.id}
          className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
          onClick={() => onCategoryChange(category.id)}
        >
          <i className={category.icon}></i> {category.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter