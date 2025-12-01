


import React, { useState } from 'react';
import { AiOutlineSearch } from "react-icons/ai";
import { ReactSearchAutocomplete } from 'react-search-autocomplete';


const SearchBar = ({ onSearch, faqData }) => {
    const [query, setQuery] = useState('');
    
    // const [items] = useState(faqData);
    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    const questionsArray = Object.values(faqData[0]).flatMap(category => 
        category.map(q => ({
            id: q.p_id, // Use the id from the question object
            name: q.question // Use the question text as name
        }))
    );
    const handleSearch = () => {
        alert("SEARCH")
        if (onSearch) {
            onSearch(query);
            
        }
    };
    const handleOnSearch = (string, results) => {
        console.log(string, results);
        

    };

    const handleOnSelect = (item) => {
        console.log(item);
        onSearch(item.id);
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="search-bar-container">
           <ReactSearchAutocomplete
                items={questionsArray}
                onSelect={handleOnSelect}
                onSearch={handleOnSearch}
                placeholder="Search..."
                autoFocus
                styling={{
                    height: '40px',
                    border: '1px solid #dfe1e5',
                    borderRadius: '4px',
                    backgroundColor: 'white',
                    color: '#212121',
                    fontSize: '14px',
                    fontFamily: 'Helvetica, sans-serif',
                }}
            />
     
            {/* <input
                type="text"
                value={query}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder="Find Query..."
                className="search-input"
            /> */}
            
        </div>
    );
};

export default SearchBar;