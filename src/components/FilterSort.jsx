import './FilterSort.css';

const FilterSort = ({
    selectedCategory,
    onCategoryChange,
    sortBy,
    onSortChange,
    productCount
}) => {
    const categories = ['All', 'Electronics', 'Clothing', 'Books'];
    const sortOptions = [
        { value: 'default', label: 'Default' },
        { value: 'price-low', label: 'Price: Low to High' },
        { value: 'price-high', label: 'Price: High to Low' }
    ];

    return (
        <div className="filter-sort">
            <div className="filter-sort-controls">
                <div className="filter-group">
                    <label htmlFor="category-filter" className="filter-label">
                        Category
                    </label>
                    <select
                        id="category-filter"
                        value={selectedCategory}
                        onChange={(e) => onCategoryChange(e.target.value)}
                        className="filter-select"
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="sort-by" className="filter-label">
                        Sort By
                    </label>
                    <select
                        id="sort-by"
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="filter-select"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="product-count">
                {productCount} {productCount === 1 ? 'product' : 'products'} found
            </div>
        </div>
    );
};

export default FilterSort;
