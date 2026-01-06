import React from 'react';

const FilterForm = ({ filterText, onFilterChange }) => {
    return (
        <div className="filter-form">
            <label htmlFor="filter">Filter Posts:</label>
            <input
                id="filter"
                type="text"
                value={filterText}
                onChange={(e) => onFilterChange(e.target.value)}
                placeholder="Search by title..."
            />
        </div>
    );
};

export default FilterForm;