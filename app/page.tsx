import { prisma } from '../lib/prisma';
import CheckoutButton from './components/CheckoutButton';
import ProductFilters from './components/ProductFilters';

export const dynamic = 'force-dynamic'; 

// Sửa lại kiểu dữ liệu của searchParams thành Promise
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // 1. "Mở hộp" searchParams bằng lệnh await
  const params = await searchParams;

  // 2. Đọc các giá trị từ biến 'params' (thay vì searchParams như cũ)
  const q = typeof params.q === 'string' ? params.q : undefined;
  const min = typeof params.min === 'string' ? params.min : undefined;
  const max = typeof params.max === 'string' ? params.max : undefined;

  // 3. Xây dựng bộ điều kiện truy vấn động cho Prisma
  const whereClause: any = {};

  if (q) {
    whereClause.name = { contains: q, mode: 'insensitive' };
  }

  if (min || max) {
    whereClause.price = {};
    if (min) whereClause.price.gte = Number(min);
    if (max) whereClause.price.lte = Number(max);
  }

  // 4. Lấy sản phẩm dựa trên điều kiện đã lọc
  const productsRaw = await prisma.product.findMany({
    where: whereClause,
    orderBy: { id: 'desc' }
  });

  const products = productsRaw.map(product => ({
    ...product,
    price: Number(product.price) 
  }));

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Danh sách sản phẩm</h1>
      
      {/* Hiển thị thanh Tìm kiếm & Lọc ở trên cùng */}
      <ProductFilters />
      
      {products.length === 0 ? (
        <div className="bg-yellow-100 p-8 rounded-lg text-center text-yellow-800">
          <p className="text-lg font-medium">Không tìm thấy sản phẩm nào phù hợp với bộ lọc của bạn.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border rounded-xl p-5 shadow-sm hover:shadow-md transition">
              {product.images && product.images.length > 0 ? (
                <img src={product.images[0]} alt={product.name} className="w-full h-48 object-cover rounded-md mb-4" />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-md mb-4 flex items-center justify-center text-gray-500">No Image</div>
              )}
              
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-gray-600 line-clamp-2">{product.description}</p>
              
              <CheckoutButton product={product} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}