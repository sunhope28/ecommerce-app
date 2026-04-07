import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Bắt đầu nạp dữ liệu mẫu...');

  // 1. Tạo Danh mục (Categories)
  const categoryDienThoai = await prisma.category.upsert({
    where: { slug: 'dien-thoai' },
    update: {},
    create: {
      name: 'Điện thoại',
      slug: 'dien-thoai',
    },
  });

  const categoryLaptop = await prisma.category.upsert({
    where: { slug: 'laptop' },
    update: {},
    create: {
      name: 'Laptop',
      slug: 'laptop',
    },
  });

  // 2. Tạo Sản phẩm (Products)
  await prisma.product.upsert({
    where: { slug: 'iphone-15-pro-max' },
    update: {},
    create: {
      name: 'iPhone 15 Pro Max',
      slug: 'iphone-15-pro-max',
      price: 1199.00,
      stock: 50,
      images: ['https://placehold.co/600x400/png?text=iPhone+15'],
      featured: true,
      categoryId: categoryDienThoai.id,
    },
  });

  await prisma.product.upsert({
    where: { slug: 'macbook-pro-m3' },
    update: {},
    create: {
      name: 'MacBook Pro M3',
      slug: 'macbook-pro-m3',
      price: 1999.00,
      stock: 20,
      images: ['https://placehold.co/600x400/png?text=Macbook+Pro'],
      featured: true,
      categoryId: categoryLaptop.id,
    },
  });

  console.log('Đã nạp dữ liệu thành công!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });