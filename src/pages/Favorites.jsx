import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import { mockProperties } from '../data/mockProperties'
import useStore from '../store/useStore'

/**
 * Favorites page showing all saved properties
 */
function Favorites() {
  const { favorites } = useStore()

  // Get favorite properties from mock data
  const favoriteProperties = useMemo(() => {
    return mockProperties.filter(property => favorites.includes(property.id))
  }, [favorites])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">My Favorites</h1>
        <p className="text-gray-600">
          {favoriteProperties.length === 0
            ? "You haven't saved any properties yet"
            : `You have ${favoriteProperties.length} saved ${favoriteProperties.length === 1 ? 'property' : 'properties'}`}
        </p>
      </div>

      {favoriteProperties.length === 0 ? (
        <div className="text-center py-16">
          <svg className="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">
            No favorites yet
          </h3>
          <p className="text-gray-600 mb-6">
            Start browsing properties and save your favorites
          </p>
          <Link
            to="/search"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-semibold"
          >
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites

