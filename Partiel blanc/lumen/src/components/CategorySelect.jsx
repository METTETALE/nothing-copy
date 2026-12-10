

import './CategorySelect.css';

function CategorySelect({ category, setCategory, categories }) {

    return (
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="category-select">
            <option value="">Toutes les catégories</option>
            {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
    );
}

export default CategorySelect;