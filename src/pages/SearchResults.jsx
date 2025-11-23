import { useState, useMemo } from 'react'
import SearchBar from '../components/SearchBar'
import FilterSidebar from '../components/FilterSidebar'
import PropertyCard from '../components/PropertyCard'
import { mockProperties } from '../data/mockProperties'
import useStore from '../store/useStore'

/**
 * Search results page with filters and property listings
 * Implements live search and filtering functionality
 */
function SearchResults() {
  const { searchQuery, filters } = useStore()
  const [showFilters, setShowFilters] = useState(false)

  // Filter properties based on search query and filters
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Search query filter (city, region, address, title)
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch =
          property.city.toLowerCase().includes(query) ||
          property.region.toLowerCase().includes(query) ||
          property.address.toLowerCase().includes(query) ||
          property.title.toLowerCase().includes(query)
        
        if (!matchesSearch) return false
      }

      // Property type filter
      if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) {
        return false
      }

      // Listing type filter
      if (filters.listingType !== 'all' && property.listingType !== filters.listingType) {
        return false
      }

      // Price range filter
      if (filters.minPrice && property.price < parseInt(filters.minPrice)) {
        return false
      }
      if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) {
        return false
      }

      // Rooms filter
      if (filters.minRooms && property.rooms < parseInt(filters.minRooms)) {
        return false
      }
      if (filters.maxRooms && property.rooms > parseInt(filters.maxRooms)) {
        return false
      }

      // Bathrooms filter
      if (filters.minBathrooms && property.bathrooms < parseInt(filters.minBathrooms)) {
        return false
      }
      if (filters.maxBathrooms && property.bathrooms > parseInt(filters.maxBathrooms)) {
        return false
      }

      // Area filter
      if (filters.minArea && property.area < parseInt(filters.minArea)) {
        return false
      }
      if (filters.maxArea && property.area > parseInt(filters.maxArea)) {
        return false
      }

      // City filter
      if (filters.city) {
        const cityQuery = filters.city.toLowerCase()
        if (
          !property.city.toLowerCase().includes(cityQuery) &&
          !property.region.toLowerCase().includes(cityQuery)
        ) {
          return false
        }
      }

      return true
    })
  }, [searchQuery, filters])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter Sidebar */}
        <div className="lg:w-80">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden w-full mb-4 px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold"
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <FilterSidebar />
          </div>
        </div>

        {/* Results */}
        <div className="flex-1">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {filteredProperties.length} Properties Found
            </h2>
            {searchQuery && (
              <p className="text-gray-600 mt-2">
                Results for: <span className="font-semibold">"{searchQuery}"</span>
              </p>
            )}
          </div>

          {filteredProperties.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                No properties found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search criteria or filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchResults

