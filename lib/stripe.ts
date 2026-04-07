import Stripe from 'stripe';

// Khởi tạo Stripe với Secret Key từ biến môi trường
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10', // Sử dụng phiên bản API mới nhất
  typescript: true,
});