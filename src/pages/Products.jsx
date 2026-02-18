import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import Loading from '../components/Loading';
import './Products.css';

const Products = () => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  // État local pour les filtres
  const [filters, setFilters] = useState({
    category: queryParams.get('category') || 'all',
    brands: [],
    priceRange: { min: 0, max: 2000 },
    sortBy: 'default'
  });

  // Filtrer les produits quand les filtres ou l'URL changent
  useEffect(() => {
    setLoading(true);
    
    // Simuler un chargement
    setTimeout(() => {
      let filtered = [...products];

      // Mettre à jour la catégorie depuis l'URL si elle change
      const categoryFromUrl = queryParams.get('category');
      const activeCategory = categoryFromUrl || filters.category;

      // 1. Filtre par catégorie
      if (activeCategory !== 'all') {
        filtered = filtered.filter(p => p.category === activeCategory);
      }

      // 2. Filtre par recherche
      const searchParam = queryParams.get('search');
      if (searchParam) {
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(searchParam.toLowerCase()) ||
          p.description.toLowerCase().includes(searchParam.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchParam.toLowerCase())
        );
      }

      // 3. Filtre par marques
      if (filters.brands.length > 0) {
        filtered = filtered.filter(p => filters.brands.includes(p.brand));
      }

      // 4. Filtre par prix
      filtered = filtered.filter(p => 
        p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
      );

      // 5. Tri
      switch (filters.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'name':
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        default:
          break;
      }

      setFilteredProducts(filtered);
      setLoading(false);
    }, 300);
  }, [filters, location.search]);

  // Fonction pour mettre à jour les filtres
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Fonction pour réinitialiser tous les filtres
  const resetAllFilters = () => {
    setFilters({
      category: 'all',
      brands: [],
      priceRange: { min: 0, max: 2000 },
      sortBy: 'default'
    });
    // Enlever les paramètres de l'URL
    window.history.pushState({}, '', '/products');
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1 className="products-title">Nos Produits</h1>
        
        {/* Afficher la catégorie sélectionnée */}
        {filters.category !== 'all' && (
          <p className="category-info">
            Catégorie : <span className="highlight">{filters.category}</span>
          </p>
        )}
        
        {/* Afficher la recherche */}
        {queryParams.get('search') && (
          <p className="search-info">
            Recherche : "{queryParams.get('search')}"
          </p>
        )}
        
        {/* Nombre de produits */}
        <p className="products-count">
          {filteredProducts.length} produit(s) trouvé(s)
        </p>
      </div>

      <div className="products-container">
        {/* Sidebar des filtres */}
        <aside className="filters-sidebar">
          <Filters onFilterChange={handleFilterChange} />
        </aside>

        {/* Grille des produits */}
        <main className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="no-products">
              <p>Aucun produit ne correspond à vos critères.</p>
              <button 
                className="reset-filters-btn"
                onClick={resetAllFilters}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;