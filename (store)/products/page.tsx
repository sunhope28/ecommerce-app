export default async function ProductsPage({ searchParams }) {
 const { category, minPrice, maxPrice, q, sort } = searchParams
 const products = await prisma.product.findMany({
 where: {
 AND: [
 category ? { category: { slug: category } } : {},
 minPrice ? { price: { gte: Number(minPrice) } } : {},
 maxPrice ? { price: { lte: Number(maxPrice) } } : {},
 q ? { OR: [
 { name: { contains: q, mode: "insensitive" } },
 { description: { contains: q, mode: "insensitive" } }
 ]} : {},
 ]
 },
 include: { category: true },
 orderBy: sort === "price-asc" ? { price: "asc" }
 : sort === "newest" ? { createdAt: "desc" }
 : { featured: "desc" }
 })
 return (
 <div className="container mx-auto px-4 py-8">
 <div className="flex gap-8">
 <ProductFilters categories={categories} />
 <div className="grid grid-cols-3 gap-6">
 {products.map(p => <ProductCard key={p.id} product={p} />)}
 </div>
 </div>
 </div>
 )
}