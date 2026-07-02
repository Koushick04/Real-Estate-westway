import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { X, ArrowRightLeft, Scale, Percent, Home } from 'lucide-react';

export const ComparisonDrawer: React.FC = () => {
  const { compareCart, toggleCompare } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  if (compareCart.length === 0) return null;

  return (
    <>
      {/* Floating Bottom Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4 animate-fade-in-up">
        <div className="luxury-glass shadow-2xl rounded-2xl p-4 border border-[#D8C3A5] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#202020] text-white p-2 rounded-lg">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#202020]">Compare Properties</h4>
              <p className="text-xs text-[#A78A7F]">{compareCart.length} of 3 selected</p>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-[200px] md:max-w-xs">
            {compareCart.map((p) => (
              <div key={p.id} className="relative group shrink-0">
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-12 h-12 rounded-lg object-cover border border-stone-200"
                />
                <button
                  onClick={() => toggleCompare(p)}
                  className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 shadow-md hover:bg-red-600 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300"
          >
            Compare Now
          </button>
        </div>
      </div>

      {/* Comparison Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#F8F6F3] rounded-3xl w-full max-w-6xl shadow-2xl overflow-hidden border border-[#D8C3A5]/40 animate-fade-in-up">
            {/* Modal Header */}
            <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <Scale className="w-6 h-6 text-[#A78A7F]" />
                <h2 className="text-2xl font-serif text-[#202020]">Property Comparison</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="bg-[#F8F6F3] p-2.5 rounded-full text-stone-500 hover:text-stone-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content Table */}
            <div className="overflow-x-auto p-8">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-stone-200">
                    <th className="py-4 font-serif text-lg text-stone-500 w-1/4">Attributes</th>
                    {compareCart.map((p) => (
                      <th key={p.id} className="py-4 px-6 w-1/4">
                        <div className="space-y-3">
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-full h-36 object-cover rounded-2xl shadow-sm border border-stone-100"
                          />
                          <div>
                            <h3 className="font-serif text-lg text-[#202020] line-clamp-1">{p.title}</h3>
                            <p className="text-sm font-semibold text-[#A78A7F]">
                              {p.price > 0 ? `$${(p.price / 1000000).toFixed(2)}M` : 'Contact for Rent'}
                            </p>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/80 text-sm">
                  {/* Category */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020] flex items-center gap-2">
                      <Home className="w-4 h-4 text-stone-400" /> Category
                    </td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600 capitalize">
                        {p.type} ({p.category})
                      </td>
                    ))}
                  </tr>

                  {/* Location */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020]">Location</td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600">
                        {p.location}
                      </td>
                    ))}
                  </tr>

                  {/* Space Area */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020]">Total Area</td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600">
                        {p.area.toLocaleString()} sq ft
                      </td>
                    ))}
                  </tr>

                  {/* Configuration */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020]">Beds / Baths</td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600">
                        {p.bedrooms !== undefined ? `${p.bedrooms} Beds, ${p.bathrooms} Baths` : 'N/A'}
                      </td>
                    ))}
                  </tr>

                  {/* Price Per SqFt */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020]">Price per sq ft</td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600">
                        {p.pricePerSqFt ? `$${p.pricePerSqFt}` : 'N/A'}
                      </td>
                    ))}
                  </tr>

                  {/* ROI / Return */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020] flex items-center gap-2">
                      <Percent className="w-4 h-4 text-stone-400" /> Projected ROI
                    </td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600">
                        {p.roi ? `${p.roi}%` : 'N/A'}
                      </td>
                    ))}
                  </tr>

                  {/* Amenities */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020] valign-top">Key Amenities</td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6 text-stone-600">
                        <div className="flex flex-wrap gap-1">
                          {p.amenities.slice(0, 4).map((a, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-stone-200/50 text-stone-700 px-2 py-0.5 rounded"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Remove */}
                  <tr>
                    <td className="py-4 font-semibold text-[#202020]">Actions</td>
                    {compareCart.map((p) => (
                      <td key={p.id} className="py-4 px-6">
                        <button
                          onClick={() => toggleCompare(p)}
                          className="text-xs text-red-500 hover:text-red-700 font-semibold"
                        >
                          Remove from list
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default ComparisonDrawer;
