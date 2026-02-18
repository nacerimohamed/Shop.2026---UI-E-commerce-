import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { categories, brands } from '../data/products';
import './Filters.css';

const Filters = ({ onFilterChange }) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  // États locaux
  const [selectedCategory, setSelectedCategory] = useState(queryParams.get('category') || 'all');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });
  const [sortBy, setSortBy] = useState('default');

  // Mettre à jour la catégorie quand l'URL change
  useEffect(() => {
    const categoryFromUrl = queryParams.get('category');
    if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [location.search]);

  // Changer de catégorie
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange({ 
      category, 
      brands: selectedBrands, 
      priceRange, 
      sortBy 
    });
  };

  // Changer les marques
  const handleBrandChange = (brand) => {
    const newBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter(b => b !== brand)
      : [...selectedBrands, brand];
    
    setSelectedBrands(newBrands);
    onFilterChange({ 
      category: selectedCategory, 
      brands: newBrands, 
      priceRange, 
      sortBy 
    });
  };

  // Changer le prix
  const handlePriceChange = (type, value) => {
    const numValue = value === '' ? 0 : Number(value);
    const newRange = { ...priceRange, [type]: numValue };
    
    setPriceRange(newRange);
    onFilterChange({ 
      category: selectedCategory, 
      brands: selectedBrands, 
      priceRange: newRange, 
      sortBy 
    });
  };

  // Changer le tri
  const handleSortChange = (e) => {
    const newSort = e.target.value;
    setSortBy(newSort);
    onFilterChange({ 
      category: selectedCategory, 
      brands: selectedBrands, 
      priceRange, 
      sortBy: newSort 
    });
  };

  // Réinitialiser les filtres
  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrands([]);
    setPriceRange({ min: 0, max: 2000 });
    setSortBy('default');
    
    onFilterChange({ 
      category: 'all', 
      brands: [], 
      priceRange: { min: 0, max: 2000 }, 
      sortBy: 'default' 
    });
  };

  return (
    <div className="filters">
      <h3 className="filters-title">Filtres</h3>
      
      {/* Catégories */}
      <div className="filter-section">
        <h4 className="filter-section-title">Catégories</h4>
        {categories.map(cat => (
          <label key={cat.id} className="filter-option">
            <input
              type="radio"
              name="category"
              value={cat.id}
              checked={selectedCategory === cat.id}
              onChange={() => handleCategoryChange(cat.id)}
            />
            <span>{cat.name}</span>
          </label>
        ))}
      </div>

      {/* Marques */}
      <div className="filter-section">
        <h4 className="filter-section-title">Marques</h4>
        {brands.map(brand => (
          <label key={brand} className="filter-option">
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => handleBrandChange(brand)}
            />
            <span>{brand}</span>
          </label>
        ))}
      </div>

      {/* Prix */}
      <div className="filter-section">
        <h4 className="filter-section-title">Prix</h4>
        <div className="price-inputs">
          <input
            type="number"
            min="0"
            max={priceRange.max}
            value={priceRange.min}
            onChange={(e) => handlePriceChange('min', e.target.value)}
            className="price-input"
            placeholder="Min"
          />
          <span>-</span>
          <input
            type="number"
            min={priceRange.min}
            max="2000"
            value={priceRange.max}
            onChange={(e) => handlePriceChange('max', e.target.value)}
            className="price-input"
            placeholder="Max"
          />
        </div>
      </div>

      {/* Tri */}
      <div className="filter-section">
        <h4 className="filter-section-title">Trier par</h4>
        <select value={sortBy} onChange={handleSortChange} className="sort-select">
          <option value="default">Par défaut</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="rating">Meilleures notes</option>
          <option value="name">Nom</option>
        </select>
      </div>

      {/* Bouton réinitialiser */}
      <button className="reset-filters-btn" onClick={resetFilters}>
        Réinitialiser les filtres
      </button>
    </div>
  );
};

export default Filters;