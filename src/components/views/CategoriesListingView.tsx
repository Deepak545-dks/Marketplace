import React, { useState, useMemo } from 'react';
import { ServiceItem, FilterState, ViewMode } from '../../types';

interface CategoriesListingViewProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
  onBookNow: (service: ServiceItem) => void;
  onNavigate: (view: ViewMode) => void;
}

export const CategoriesListingView: React.FC<CategoriesListingViewProps> = ({
  services,
  onSelectService,
  onBookNow,
  onNavigate
}) => {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    minPrice: '',
    maxPrice: '',
    minRating: null,
    availableToday: false,
    availableThisWeek: false,
    verifiedOnly: true,
    sortBy: 'recommended'
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const filteredServices = useMemo(() => {
    return services.filter((srv) => {
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const match =
          srv.title.toLowerCase().includes(q) ||
          srv.description.toLowerCase().includes(q) ||
          srv.merchantName.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (filters.minPrice !== '' && srv.price < Number(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice !== '' && srv.price > Number(filters.maxPrice)) {
        return false;
      }
      if (filters.minRating !== null && srv.rating < filters.minRating) {
        return false;
      }
      if (filters.availableToday && !srv.availabilityText.toLowerCase().includes('today')) {
        return false;
      }
      if (filters.verifiedOnly && !srv.isVerified) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'price_asc') return a.price - b.price;
      if (filters.sortBy === 'price_desc') return b.price - a.price;
      return 0; // recommended
    });
  }, [services, filters]);

  const totalPages = Math.ceil(filteredServices.length / itemsPerPage) || 1;
  const paginatedServices = filteredServices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <main className="max-w-[1280px] mx-auto px-6 py-8 flex-1 w-full">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-slate-400 mb-6">
        <button onClick={() => onNavigate('categories')} className="hover:text-indigo-400 transition-colors">
          Categories
        </button>
        <span className="material-symbols-outlined text-xs text-slate-600">chevron_right</span>
        <span className="text-white font-medium">Home Services</span>
      </nav>

      {/* Header Info */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
          Home Services
        </h1>
        <p className="text-slate-400 max-w-3xl leading-relaxed text-base">
          Find trusted professionals for cleaning, plumbing, electrical work, and general repairs to keep your home in top condition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg text-white">Filters</h2>
              <button
                onClick={() =>
                  setFilters({
                    searchQuery: '',
                    minPrice: '',
                    maxPrice: '',
                    minRating: null,
                    availableToday: false,
                    availableThisWeek: false,
                    verifiedOnly: false,
                    sortBy: 'recommended'
                  })
                }
                className="text-xs text-indigo-400 font-medium hover:text-indigo-300 hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                Price Range
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="$ Min"
                  value={filters.minPrice}
                  onChange={(e) =>
                    setFilters({ ...filters, minPrice: e.target.value ? Number(e.target.value) : '' })
                  }
                  className="w-full h-9 px-3 border border-slate-700 bg-slate-900 text-white rounded-md text-sm focus:border-indigo-500 focus:outline-none"
                />
                <span className="text-slate-500">-</span>
                <input
                  type="number"
                  placeholder="$ Max"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : '' })
                  }
                  className="w-full h-9 px-3 border border-slate-700 bg-slate-900 text-white rounded-md text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                Rating
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.minRating === null}
                    onChange={() => setFilters({ ...filters, minRating: null })}
                    className="accent-indigo-600"
                  />
                  <span>All Ratings</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.minRating === 4.0}
                    onChange={() => setFilters({ ...filters, minRating: 4.0 })}
                    className="accent-indigo-600"
                  />
                  <span>4.0 &amp; up</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.minRating === 3.0}
                    onChange={() => setFilters({ ...filters, minRating: 3.0 })}
                    className="accent-indigo-600"
                  />
                  <span>3.0 &amp; up</span>
                </label>
              </div>
            </div>

            {/* Availability Filter */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                Availability
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.availableToday}
                    onChange={(e) =>
                      setFilters({ ...filters, availableToday: e.target.checked })
                    }
                    className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 accent-indigo-600"
                  />
                  <span>Available Today</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.availableThisWeek}
                    onChange={(e) =>
                      setFilters({ ...filters, availableThisWeek: e.target.checked })
                    }
                    className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 accent-indigo-600"
                  />
                  <span>Available This Week</span>
                </label>
              </div>
            </div>

            {/* Merchant Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">
                Merchant Status
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.verifiedOnly}
                    onChange={(e) =>
                      setFilters({ ...filters, verifiedOnly: e.target.checked })
                    }
                    className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 accent-indigo-600"
                  />
                  <span className="flex items-center gap-1">
                    <span>ProService Verified</span>
                    <span className="material-symbols-outlined text-emerald-400 text-xs">
                      verified
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Bar for Results */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0f172a] p-4 rounded-xl border border-slate-800 shadow-md">
            <div className="relative w-full sm:w-72">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                search
              </span>
              <input
                type="text"
                placeholder="Search within Home Services"
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                className="w-full h-9 pl-9 pr-4 rounded-md border border-slate-700 bg-slate-900 text-white text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
              <label htmlFor="sort-select" className="text-sm text-slate-400 whitespace-nowrap">Sort by:</label>
              <select
                id="sort-select"
                aria-label="Sort services by"
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters({ ...filters, sortBy: e.target.value as FilterState['sortBy'] })
                }
                className="h-9 px-3 border border-slate-700 rounded-md text-sm bg-slate-900 focus:border-indigo-500 focus:outline-none text-white"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="price_asc">Lowest Price</option>
                <option value="price_desc">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Result Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paginatedServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#0f172a] rounded-xl border border-slate-800 overflow-hidden shadow-md hover:border-indigo-500/50 hover:shadow-xl transition-all flex flex-col group cursor-pointer"
                onClick={() => onSelectService(service)}
              >
                {/* Card Top Image Banner */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-[#090d16]/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-white shadow-xs border border-slate-700">
                    {service.currency}{service.price}
                    {service.priceType === 'hourly' && <span className="text-[10px] font-normal text-slate-400">/hr</span>}
                    {service.priceType === 'starting' && <span className="text-[10px] font-normal text-slate-400">+</span>}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-white leading-snug group-hover:text-indigo-400 transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex items-center space-x-1 text-sm mb-3">
                      <span className="material-symbols-outlined text-amber-400 text-sm fill-1">
                        star
                      </span>
                      <span className="font-bold text-white">{service.rating}</span>
                      <span className="text-slate-400">({service.reviewsCount})</span>
                    </div>

                    <p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-800 shrink-0 border border-slate-700">
                        <img
                          src={service.merchantAvatar}
                          alt={service.merchantName}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white flex items-center gap-1">
                          {service.merchantName}
                          {service.isVerified && (
                            <span className="material-symbols-outlined text-emerald-400 text-xs">
                              verified
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-slate-400">{service.availabilityText}</p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookNow(service);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-4 rounded-md transition-colors shadow-xs"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="bg-[#0f172a] rounded-xl border border-slate-800 p-12 text-center shadow-lg">
              <span className="material-symbols-outlined text-4xl text-slate-600 mb-2">
                search_off
              </span>
              <h3 className="font-bold text-lg text-white mb-1">No services found</h3>
              <p className="text-sm text-slate-400">Try adjusting your search criteria or filters.</p>
            </div>
          )}

          {/* Pagination */}
          {filteredServices.length > 0 && (
            <div className="flex justify-center items-center space-x-2 pt-6">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-9 h-9 flex items-center justify-center border border-slate-700 bg-slate-900 rounded-md text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-slate-900 transition-colors"
              >
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const p = idx + 1;
                return (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`w-9 h-9 flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                      currentPage === p
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-9 h-9 flex items-center justify-center border border-slate-700 bg-slate-900 rounded-md text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-slate-900 transition-colors"
              >
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
