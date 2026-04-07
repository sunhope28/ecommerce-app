import Link from 'next/link';

export default function CheckoutSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="p-8 bg-white rounded-2xl shadow-sm border text-center max-w-md w-full">
        <div className="text-green-500 text-6xl mb-4 flex justify-center">
          {/* Icon dấu tích xanh */}
          <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Thanh toán thành công!</h1>
        <p className="text-gray-600 mb-8">
          Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đã được lưu vào hệ thống an toàn.
        </p>
        <Link 
          href="/" 
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition inline-block w-full"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    </div>
  );
}