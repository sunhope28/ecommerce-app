import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '../../../../lib/stripe';
import { prisma } from '../../../../lib/prisma';
// 1. Import hàm gửi email từ lib
import { sendOrderConfirmationEmail } from '../../../../lib/email';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Thiếu chữ ký Stripe" }, { status: 400 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    console.error(`❌ Lỗi xác thực Webhook: ${error.message}`);
    return NextResponse.json({ error: `Webhook Error: ${error.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    
    console.log("💰 Thanh toán thành công cho session:", session.id);

    try {
      const orderItems = session.metadata?.orderItems 
        ? JSON.parse(session.metadata.orderItems) 
        : [];

      if (orderItems.length === 0) {
        throw new Error("Không tìm thấy thông tin sản phẩm trong metadata");
      }

      const order = await prisma.order.create({
        data: {
          email: session.customer_email || session.customer_details?.email || 'Khách vãng lai',
          stripeId: session.id,
          total: session.amount_total / 100, 
          status: 'PAID',
          items: {
            create: orderItems.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price
            }))
          }
        }
      });

      console.log("✅ Đã tạo đơn hàng thành công trong Database, ID Đơn hàng:", order.id);

      // 2. Thực hiện gửi email xác nhận ở đây
      if (order.email && order.email !== 'Khách vãng lai') {
        console.log(`📧 Đang gửi email xác nhận tới: ${order.email}`);
        await sendOrderConfirmationEmail(
          order.email, 
          order.id, 
          Number(order.total)
        );
      }

    } catch (dbError) {
      console.error("❌ Lỗi khi lưu vào Database:", dbError);
      return NextResponse.json({ error: "Lỗi lưu Database" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}