import { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterSort from './components/FilterSort';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import products from './data/products';
import './App.css';

function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('default');

    // Filter and sort products
    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // Apply search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
        }

        // Apply category filter
        if (selectedCategory !== 'All') {
            result = result.filter(product => product.category === selectedCategory);
        }

        // Apply sorting
        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }, [searchQuery, selectedCategory, sortBy]);

    return (
        <div className="app">
            <Header />

            <main className="main-content">
                <div className="container">
                    <div className="hero-section">
                        <h1 className="hero-title">Discover Amazing Products</h1>
                        <p className="hero-subtitle">
                            Shop our curated collection of electronics, clothing, and books
                        </p>
                    </div>

                    <div className="controls-section">
                        <SearchBar value={searchQuery} onChange={setSearchQuery} />
                        <FilterSort
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                            productCount={filteredAndSortedProducts.length}
                        />
                    </div>

                    <ProductGrid products={filteredAndSortedProducts} />
                </div>
            </main>

            <Cart />

            <footer className="footer">
                <div className="container">
                    <p className="footer-text">
                        © 2026 ShopHub. Built with React.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;
