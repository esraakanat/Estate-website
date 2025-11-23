import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPropertyById, formatPrice } from '../data/mockProperties'
import PropertyMap from '../components/PropertyMap'
import useStore from '../store/useStore'

/**
 * Property details page with image gallery, full description, and map
 */
function PropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = getPropertyById(id)
  const { isFavorite, addToFavorites, removeFromFavorites } = useStore()
  const [selectedImage, setSelectedImage] = useState(0)
  const favorite = property ? isFavorite(property.id) : false

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Property Not Found</h2>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
        >
          Go Home
        </button>
      </div>
    )
  }

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(property.id)
    } else {
      addToFavorites(property.id)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-gray-600 hover:text-primary-600 transition"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="mb-8">
            <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden mb-4 bg-gray-200">
              <img
                src={property.images[selectedImage]}
                alt={property.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/800x600/cccccc/666666?text=${encodeURIComponent(property.title)}`
                }}
                loading="lazy"
              />
              {/* Favorite Button */}
              <button
                onClick={handleFavoriteClick}
                className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"
              >
                {favorite ? (
                  <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )}
              </button>
            </div>
            
            {/* Thumbnail Gallery */}
            {property.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {property.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-24 rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === index
                        ? 'border-primary-600'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${property.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/200x150/cccccc/666666?text=Image+${index + 1}`
                      }}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title and Price */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                {property.title}
              </h1>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                property.listingType === 'sale'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {property.listingType === 'sale' ? 'For Sale' : 'For Rent'}
              </span>
            </div>
            <div className="text-3xl font-bold text-primary-600 mb-4">
              {formatPrice(property.price, property.listingType)}
            </div>
            <p className="text-gray-600 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {property.address}
            </p>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Property Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Property Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-gray-600 mb-1">Rooms</div>
                <div className="text-xl font-semibold text-gray-800">{property.rooms}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Bathrooms</div>
                <div className="text-xl font-semibold text-gray-800">{property.bathrooms}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Area</div>
                <div className="text-xl font-semibold text-gray-800">{property.area} m²</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Property Type</div>
                <div className="text-xl font-semibold text-gray-800 capitalize">{property.propertyType}</div>
              </div>
            </div>
          </div>

          {/* Building Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Building Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <div className="text-sm text-gray-600 mb-1">Year Built</div>
                <div className="text-lg font-semibold text-gray-800">{property.yearBuilt}</div>
              </div>
              {property.floor && (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Floor</div>
                  <div className="text-lg font-semibold text-gray-800">{property.floor}</div>
                </div>
              )}
              <div>
                <div className="text-sm text-gray-600 mb-1">Parking</div>
                <div className="text-lg font-semibold text-gray-800">
                  {property.parking ? 'Yes' : 'No'}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Balcony</div>
                <div className="text-lg font-semibold text-gray-800">
                  {property.balcony ? 'Yes' : 'No'}
                </div>
              </div>
              {property.elevator !== undefined && (
                <div>
                  <div className="text-sm text-gray-600 mb-1">Elevator</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {property.elevator ? 'Yes' : 'No'}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Map */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Location</h2>
            <PropertyMap coordinates={property.coordinates} address={property.address} />
          </div>
        </div>

        {/* Sidebar - Contact Agent */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Contact Agent</h3>
            
            {/* Agent Info */}
            <div className="flex items-center mb-6">
              <img
                src={property.agent.image}
                alt={property.agent.name}
                className="w-16 h-16 rounded-full object-cover mr-4"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(property.agent.name)}&background=0ea5e9&color=fff`
                }}
              />
              <div>
                <div className="font-semibold text-gray-800">{property.agent.name}</div>
                <div className="text-sm text-gray-600">Real Estate Agent</div>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="space-y-3">
              <a
                href={`tel:${property.agent.phone}`}
                className="block w-full px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-center font-semibold"
              >
                Call Agent
              </a>
              <a
                href={`mailto:${property.agent.email}`}
                className="block w-full px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition text-center font-semibold"
              >
                Email Agent
              </a>
            </div>

            {/* Contact Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {property.agent.phone}
                </div>
                <div className="flex items-center text-gray-600">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {property.agent.email}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetails

