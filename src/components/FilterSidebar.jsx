import useStore from '../store/useStore'

/**
 * Filter sidebar component for search results page
 * Allows filtering by property type, price, rooms, bathrooms, area, and city
 */
function FilterSidebar() {
  const { filters, setFilters, resetFilters } = useStore()

  const handleFilterChange = (key, value) => {
    setFilters({ [key]: value })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Filters</h2>
        <button
          onClick={resetFilters}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          Reset
        </button>
      </div>

      <div className="space-y-6">
        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Property Type
          </label>
          <select
            value={filters.propertyType}
            onChange={(e) => handleFilterChange('propertyType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 bg-white"
          >
            <option value="all" className="text-gray-800">All Types</option>
            <option value="house" className="text-gray-800">House</option>
            <option value="apartment" className="text-gray-800">Apartment</option>
          </select>
        </div>

        {/* Listing Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sale / Rent
          </label>
          <select
            value={filters.listingType}
            onChange={(e) => handleFilterChange('listingType', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-800 bg-white"
          >
            <option value="all" className="text-gray-800">All</option>
            <option value="sale" className="text-gray-800">For Sale</option>
            <option value="rent" className="text-gray-800">For Rent</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range
          </label>
          <div className="space-y-2">
            <input
              type="number"
              placeholder="Min price"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Max price"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Rooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rooms
          </label>
          <div className="space-y-2">
            <input
              type="number"
              placeholder="Min rooms"
              value={filters.minRooms}
              onChange={(e) => handleFilterChange('minRooms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Max rooms"
              value={filters.maxRooms}
              onChange={(e) => handleFilterChange('maxRooms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bathrooms
          </label>
          <div className="space-y-2">
            <input
              type="number"
              placeholder="Min bathrooms"
              value={filters.minBathrooms}
              onChange={(e) => handleFilterChange('minBathrooms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Max bathrooms"
              value={filters.maxBathrooms}
              onChange={(e) => handleFilterChange('maxBathrooms', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Area */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Area (m²)
          </label>
          <div className="space-y-2">
            <input
              type="number"
              placeholder="Min area"
              value={filters.minArea}
              onChange={(e) => handleFilterChange('minArea', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Max area"
              value={filters.maxArea}
              onChange={(e) => handleFilterChange('maxArea', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City / Region
          </label>
          <input
            type="text"
            placeholder="City or region"
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )
}

export default FilterSidebar

