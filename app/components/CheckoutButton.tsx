'use client';
import { useState } from 'react';

export default function CheckoutButton({ product }: { product: any }) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      // Gọi API Checkout với 1 sản phẩm
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [{ productId: product.id, quantity: 1 }],
          email: 'khachhang@example.com' // Email giả định để test
        })
      });
      
      const data = await res.json();
      
      if (data.url) {
        // Chuyển hướng người dùng sang trang thanh toán của Stripe
        window.location.href = data.url; 
      } else {
        alert('Lỗi: ' + data.error);
      }
    } catch (error) {
      console.error(error);
      alert('Đã có lỗi xảy ra khi thanh toán!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className="mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 w-full"
    >
      {loading ? 'Đang chuyển hướng...' : `Mua ngay - $${product.price}`}
    </button>
  );
}