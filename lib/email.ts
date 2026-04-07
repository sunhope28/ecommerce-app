import { Resend } from 'resend';

// Khởi tạo Resend với API Key từ file .env
const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOrderConfirmationEmail = async (
  customerEmail: string, 
  orderId: string, 
  totalAmount: number
) => {
  try {
    const data = await resend.emails.send({
      // Lúc đang test, Resend chỉ cho phép gửi từ email mặc định này
      from: 'Acme <onboarding@resend.dev>', 
      to: [customerEmail],
      subject: `Xác nhận đơn hàng #${orderId}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #333;">Cảm ơn bạn đã mua hàng!</h2>
          <p>Xin chào,</p>
          <p>Chúng tôi đã nhận được thanh toán cho đơn hàng <strong>#${orderId}</strong> của bạn.</p>
          <p>Tổng thanh toán: <strong>$${totalAmount.toLocaleString()}</strong></p>
          <hr style="border: 1px solid #eee; margin: 20px 0;" />
          <p>Sản phẩm sẽ sớm được đóng gói và giao đến bạn.</p>
          <p>Trân trọng,<br/>Đội ngũ Ecommerce App</p>
        </div>
      `,
    });

    console.log("Đã gửi email thành công:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Lỗi khi gửi email:", error);
    return { success: false, error };
  }
};