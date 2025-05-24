import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { searchItems } from '../../../../../api';
import './GlobalSearchBar.css'
const GlobalSearchBar = ({ onResultSelect, isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({ categories: [], subcategories: [], subsubcategories: [] });
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchTimeout = useRef(null);
    const suggestionsRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Get query from URL parameters
        const urlParams = new URLSearchParams(location.search);
        const searchQuery = urlParams.get('q');

        if (searchQuery) {
            setQuery(searchQuery);
            performSearch(searchQuery);
        }

        // Add event listener to close suggestions when clicking outside
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            if (searchTimeout.current) clearTimeout(searchTimeout.current);
        };
    }, [location.search]);

    const handleClickOutside = (event) => {
        if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
            setShowSuggestions(false);
        }
    };

    const performSearch = async (searchQuery) => {
        if (!searchQuery.trim()) {
            setResults({ categories: [], subcategories: [], subsubcategories: [] });
            return;
        }

        try {
            setIsLoading(true);
            const searchResults = await searchItems(searchQuery);
            setResults(searchResults);
            setIsLoading(false);
        } catch (error) {
            console.error('Error during search:', error);
            setIsLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const newQuery = e.target.value;
        setQuery(newQuery);

        // Show suggestions container when typing
        setShowSuggestions(true);

        // Debounce search requests
        if (searchTimeout.current) {
            clearTimeout(searchTimeout.current);
        }

        searchTimeout.current = setTimeout(() => {
            performSearch(newQuery);
        }, 300);
    };

    const handleResultClick = (result) => {
        // Navigate based on result type using React Router
        let path;
        switch (result.type) {
            case 'category':
                path = `/categories/${result.id}`;
                break;
            case 'subcategory':
                path = `/subcategories/${result.id}`;
                break;
            case 'subsubcategory':
                path = `/subsubcategory/${result.id}`;
                break;
            default:
                path = '/';
        }

        // Close suggestions
        setShowSuggestions(false);

        // If onResultSelect callback exists, call it
        if (onResultSelect) {
            onResultSelect(result);
        }

        // Navigate using React Router
        navigate(path);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    // Count total results
    const totalResults = Object.values(results).reduce((sum, arr) => sum + arr.length, 0);

    return (
        <div className="global-search-container">
         <form onSubmit={handleSubmit} className="search-form">
                <div className="search-input-container">

                    <div className="form-group col-xl-9 col-lg-4 col-md-6">
                        <div className="twm-inputicon-box">
                            <i className="fa fa-search"></i>
                            <input
                                type="text"
                                placeholder="Enter Keywords..."
                                value={query}
                                border='none'
                                onChange={handleInputChange}
                                className="search-input"
                                onClick={() => setShowSuggestions(true)}
                                style={{border:'none',marginLeft:'9%',width:'85%'}}
                            />
                            {/* <GlobalSearchBar /> */}
                        </div>
                    </div>
                </div>

                {/* Live suggestions dropdown */}
                {showSuggestions && (
                    <div className="search-suggestions" ref={suggestionsRef}>
                        {isLoading ? (
                            <div className="suggestions-loading">
                                <i className="fa fa-spinner fa-spin"></i> Searching...
                            </div>
                        ) : (
                            <>
                                {totalResults > 0 ? (
                                    <div className="suggestions-content">
                                        {/* Categories Section */}
                                        {results.categories.length > 0 && (
                                            <div className="suggestion-category">
                                                <ul>
                                                    {results.categories.map(item => (
                                                        <li
                                                            key={`cat-${item.id}`}
                                                            onClick={() => handleResultClick({ ...item, type: 'category' })}
                                                        >
                                                            {item.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Subcategories Section */}
                                        {results.subcategories.length > 0 && (
                                            <div className="suggestion-category">
                                                <ul>
                                                    {results.subcategories.map(item => (
                                                        <li
                                                            key={`subcat-${item.id}`}
                                                            onClick={() => handleResultClick({ ...item, type: 'subcategory' })}
                                                        >
                                                            {item.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Sub-subcategories Section */}
                                        {results.subsubcategories.length > 0 && (
                                            <div className="suggestion-category">
                                                <ul>
                                                    {results.subsubcategories.map(item => (
                                                        <li
                                                            key={`subsubcat-${item.id}`}
                                                            onClick={() => handleResultClick({ ...item, type: 'subsubcategory' })}
                                                        >
                                                            {item.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    query.trim() && (
                                        <div className="no-suggestions">
                                            No results found for "{query}"
                                        </div>
                                    )
                                )}
                            </>
                        )}
                    </div>
                )}
            </form>   

            {/* Full page search results (optional, for the search results page) */}

        </div>
    );
};

export default GlobalSearchBar;