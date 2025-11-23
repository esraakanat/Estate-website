import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Zustand store for global state management
const useStore = create(
  persist(
    (set, get) => ({
      // User authentication state
      user: null,
      isAuthenticated: false,
      
      // Favorites stored in localStorage
      favorites: [],
      
      // Search and filter state
      searchQuery: '',
      filters: {
        propertyType: 'all',
        listingType: 'all', // sale or rent
        minPrice: '',
        maxPrice: '',
        minRooms: '',
        maxRooms: '',
        minBathrooms: '',
        maxBathrooms: '',
        minArea: '',
        maxArea: '',
        city: '',
      },
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
      
      // Favorites actions
      addToFavorites: (propertyId) => {
        const { favorites } = get()
        if (!favorites.includes(propertyId)) {
          set({ favorites: [...favorites, propertyId] })
        }
      },
      
      removeFromFavorites: (propertyId) => {
        const { favorites } = get()
        set({ favorites: favorites.filter(id => id !== propertyId) })
      },
      
      isFavorite: (propertyId) => {
        return get().favorites.includes(propertyId)
      },
      
      // Search and filter actions
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
      })),
      
      resetFilters: () => set({
        filters: {
          propertyType: 'all',
          listingType: 'all',
          minPrice: '',
          maxPrice: '',
          minRooms: '',
          maxRooms: '',
          minBathrooms: '',
          maxBathrooms: '',
          minArea: '',
          maxArea: '',
          city: '',
        }
      }),
    }),
    {
      name: 'estate-storage', // localStorage key
      partialize: (state) => ({
        favorites: state.favorites,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

export default useStore

