import React from 'react'
import './searchBar.css'

const SearchBar = ({searchTerm, setSearchTerm}) => {
  return (
    <div className='search-bar'>
        <input
            type='text'
            placeholder='Search for a coin...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='search-input'
        />
    </div>
  )
}

export default SearchBar