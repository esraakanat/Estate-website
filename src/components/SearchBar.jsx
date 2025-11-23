import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store/useStore'

/**
 * Advanced search bar component
 * Allows users to search by location, property type, and price range
 */
function SearchBar({ isHomePage = false }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [propertyType, setPropertyType] = useState('all')
  const [listingType, setListingType] = useState('all')
  const navigate = useNavigate()
  const { setSearchQuery: setGlobalSearchQuery, setFilters } = useStore()

  const handleSearch = (e) => {
    e.preventDefault()
    
    // Update global state
    setGlobalSearchQuery(searchQuery)
    setFilters({
      propertyType,
      listingType,
      city: searchQuery,
    })
    
    // Navigate to search results
    navigate('/search')
  }

  return (
    <form onSubmit={handleSearch} className={`w-full ${isHomePage ? 'max-w-4xl' : 'max-w-2xl'} mx-auto`}>
      <div className="bg-white rounded-lg shadow-lg p-4 md:p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Location Search */}
          <div className="flex-1 relative z-10">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="City, region, or address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 bg-white relative z-10"
              autoComplete="off"
            />
          </div>

          {/* Property Type */}
          <div className="md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Type
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 bg-white"
            >
              <option value="all" className="text-gray-800">All Types</option>
              <option value="house" className="text-gray-800">House</option>
              <option value="apartment" className="text-gray-800">Apartment</option>
            </select>
          </div>

          {/* Sale/Rent */}
          <div className="md:w-40">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Listing Type
            </label>
            <select
              value={listingType}
              onChange={(e) => setListingType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 bg-white"
            >
              <option value="all" className="text-gray-800">All</option>
              <option value="sale" className="text-gray-800">For Sale</option>
              <option value="rent" className="text-gray-800">For Rent</option>
            </select>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default SearchBar

