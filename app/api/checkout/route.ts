import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '../../../lib/stripe';
import { prisma } from '../../../lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, email } = body; 
    // items là một mảng do frontend gửi lên có dạng: [{ productId: '...', quantity: 2 }, ...]

    // 1. Luôn lấy thông tin và giá từ DB, tuyệt đối KHÔNG tin tưởng giá do client gửi lên
    const products = await prisma.product.findMany({
      where: { 
        id: { in: items.map((i: any) => i.productId) } 
      }
    });

    // 2. Tạo phiên thanh toán với Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map((item: any) => {
        // Khớp sản phẩm gửi từ client với sản phẩm thật trong Database
        const product = products.find((p) => p.id === item.productId);
        
        if (!product) {
          throw new Error(`Không tìm thấy sản phẩm có ID: ${item.productId}`);
        }

        return {
          price_data: {
            currency: 'vnd', // Có thể đổi thành 'vnd' tùy dự án của bạn
            product_data: { 
              name: product.name,
              images: product.images.length > 0 ? [product.images[0]] : [],
            },
            // Stripe tính tiền bằng đơn vị nhỏ nhất (cent với USD), nên phải nhân 100
            unit_amount: Math.round(Number(product.price) ) 
          },
          quantity: item.quantity
        };
      }),
      mode: 'payment',
      
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/`,
      
      // 3. ĐÍNH KÈM THÔNG TIN GIỎ HÀNG THẬT VÀO METADATA
      // Webhook sẽ dùng cục dữ liệu này để lưu vào bảng OrderItem trong Database
      metadata: {
        orderItems: JSON.stringify(
          items.map((item: any) => {
            const product = products.find((p) => p.id === item.productId);
            return {
              productId: item.productId,
              quantity: item.quantity,
              price: product ? Number(product.price) : 0
            };
          })
        )
      }
    });

    // 4. Trả về URL của Stripe để Frontend redirect người dùng sang đó
    return NextResponse.json({ url: session.url });
    
  } catch (error: any) {
    console.error('Lỗi khi tạo Stripe Checkout:', error);
    return NextResponse.json(
      { error: 'Lỗi máy chủ khi tạo thanh toán.' }, 
      { status: 500 }
    );
  }
}