import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaFilter, FaTimes } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(queryParams.get('category') || '');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState(queryParams.get('search') || '');

  useEffect(() => {
    filterAndSortProducts();
  }, [selectedCategory, selectedSubcategory, priceRange, sortBy, searchQuery]);

  useEffect(() => {
    const category = queryParams.get('category');
    const search = queryParams.get('search');
    if (category) setSelectedCategory(category);
    if (search) setSearchQuery(search);
  }, [location.search]);

  const filterAndSortProducts = () => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Subcategory filter
    if (selectedSubcategory) {
      filtered = filtered.filter(p => p.subcategory === selectedSubcategory);
    }

    // Price filter
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSubcategory('');
    setPriceRange([0, 2000]);
    setSortBy('featured');
    setSearchQuery('');
    navigate('/shop');
  };

  const getSubcategories = () => {
    if (!selectedCategory) return [];
    const categoryProducts = products.filter(p => p.category === selectedCategory);
    const subcategories = [...new Set(categoryProducts.map(p => p.subcategory))];
    return subcategories;
  };

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container">
          <h1>Shop Our Collection</h1>
          <p>{filteredProducts.length} Products Found</p>
        </div>
      </div>

      <div className="shop-content">
        <div className="container">
          <button 
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          <div className="shop-layout">
            {/* Filters Sidebar */}
            <aside className={`filters-sidebar ${showFilters ? 'active' : ''}`}>
              <div className="filters-header">
                <h2>Filters</h2>
                <button className="clear-filters" onClick={clearFilters}>
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="filter-group">
                <h3>Category</h3>
                <div className="filter-options">
                  <label className="filter-option">
                    <input
                      type="radio"
                      name="category"
                      value=""
                      checked={selectedCategory === ''}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value);
                        setSelectedSubcategory('');
                      }}
                    />
                    <span>All Products</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="radio"
                      name="category"
                      value="towels"
                      checked={selectedCategory === 'towels'}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value);
                        setSelectedSubcategory('');
                      }}
                    />
                    <span>Towels</span>
                  </label>
                  <label className="filter-option">
                    <input
                      type="radio"
                      name="category"
                      value="kids"
                      checked={selectedCategory === 'kids'}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value);
                        setSelectedSubcategory('');
                      }}
                    />
                    <span>Kids Clothing</span>
                  </label>
                </div>
              </div>

              {/* Subcategory Filter */}
              {selectedCategory && getSubcategories().length > 0 && (
                <div className="filter-group">
                  <h3>Subcategory</h3>
                  <div className="filter-options">
                    <label className="filter-option">
                      <input
                        type="radio"
                        name="subcategory"
                        value=""
                        checked={selectedSubcategory === ''}
                        onChange={(e) => setSelectedSubcategory(e.target.value)}
                      />
                      <span>All</span>
                    </label>
                    {getSubcategories().map(sub => (
                      <label key={sub} className="filter-option">
                        <input
                          type="radio"
                          name="subcategory"
                          value={sub}
                          checked={selectedSubcategory === sub}
                          onChange={(e) => setSelectedSubcategory(e.target.value)}
                        />
                        <span style={{ textTransform: 'capitalize' }}>{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Filter */}
              <div className="filter-group">
                <h3>Price Range</h3>
                <div className="price-inputs">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    min="0"
                    max="2000"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    min="0"
                    max="2000"
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="price-slider"
                />
                <div className="price-labels">
                  <span>₹0</span>
                  <span>₹2000+</span>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="products-container">
              <div className="shop-toolbar">
                <div className="sort-by">
                  <label>Sort By:</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="shop-products-grid">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="no-products">
                  <FaTimes />
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search query</p>
                  <button onClick={clearFilters} className="clear-filters-btn">
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
