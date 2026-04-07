'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Lấy giá trị hiện tại từ URL (nếu có) để điền sẵn vào ô input
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('min') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max') || '');

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Tạo chuỗi tham số URL mới
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (minPrice) params.set('min', minPrice);
    if (maxPrice) params.set('max', maxPrice);

    // Cập nhật URL mà không cần load lại toàn bộ trang
    router.push(`/?${params.toString()}`);
  };

  const handleClear = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    router.push('/'); // Trở về URL gốc
  };

  return (
    <form onSubmit={handleFilter} className="bg-white p-6 rounded-xl border shadow-sm mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Ô Tìm kiếm */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Tìm kiếm sản phẩm</label>
          <input
            type="text"
            placeholder="Nhập tên sản phẩm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Ô Giá Tối Thiểu */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Giá từ</label>
          <input
            type="number"
            placeholder="VD: 50000"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Ô Giá Tối Đa */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Đến</label>
          <input
            type="number"
            placeholder="VD: 500000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <button type="submit" className="px-6 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800">
          Áp dụng Lọc
        </button>
        <button type="button" onClick={handleClear} className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300">
          Xóa Lọc
        </button>
      </div>
    </form>
  );
}
