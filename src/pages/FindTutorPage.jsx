// src/pages/FindTutorPage.jsx

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTutors } from '../store/slices/tutorSlice';
import TutorCard from '../components/TutorCard';

const FindTutorPage = () => {
  const dispatch = useDispatch();
  const { tutors, status } = useSelector((state) => state.tutors);
  
  // Use a single state object to hold all filter values
  const [filters, setFilters] = useState({
    subject: '',
    board: '',
    tier: 'all',
    maxPrice: '',
    sortBy: 'rating_desc',
  });

  // Handle changes to any filter input
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  // Fetch tutors whenever the filters change
  useEffect(() => {
    dispatch(fetchTutors(filters));
  }, [filters, dispatch]);

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center text-[#D4AF37] mb-8">
          Find Your Perfect Tutor
        </h1>

        {/* Filters Panel */}
        <div className="bg-gray-900 p-6 rounded-lg mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          {/* Subject Filter */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1 text-gray-400">Subject</label>
            <input type="text" name="subject" value={filters.subject} onChange={handleFilterChange} placeholder="e.g., Maths" className="bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
          </div>
          
          {/* Board Filter */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1 text-gray-400">Board</label>
            <input type="text" name="board" value={filters.board} onChange={handleFilterChange} placeholder="e.g., CBSE" className="bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
          </div>

          {/* Tier Filter */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1 text-gray-400">Tutor Tier</label>
            <select name="tier" value={filters.tier} onChange={handleFilterChange} className="bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]">
              <option value="all">All Tiers</option>
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>

          {/* Price Filter */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1 text-gray-400">Max Price (₹/hr)</label>
            <input type="number" name="maxPrice" value={filters.maxPrice} onChange={handleFilterChange} placeholder="e.g., 1000" className="bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
          </div>

          {/* Sort By */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1 text-gray-400">Sort By</label>
            <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange} className="bg-gray-800 border border-gray-700 rounded-lg p-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]">
              <option value="rating_desc">Highest Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Tutor List */}
        <div>
          {status === 'loading' && <p className="text-center text-gray-400">Finding Tutors...</p>}
          {status === 'succeeded' && (
            tutors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tutors.map((tutor) => (
                  <TutorCard key={tutor.$id} tutor={tutor} />
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-400 py-10">No tutors found matching your criteria. Try adjusting your filters.</p>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default FindTutorPage;