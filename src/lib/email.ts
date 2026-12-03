import { Resend } from "resend";
import { BRAND } from "@/config/brand";
import { getSiteSettings } from "@/lib/store";
import type { OemInquiry } from "@/types";

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendOemInquiryEmails(
  inquiry: OemInquiry
): Promise<{ sent: boolean; mode: "resend" | "log" }> {
  const resend = getResendClient();
  const settings = await getSiteSettings();
  const from = process.env.EMAIL_FROM || `${BRAND.shortName} <no-reply@${BRAND.domain}>`;
  const salesEmail = process.env.SALES_NOTIFY_EMAIL || settings.email || BRAND.email;

  const typeLabelMap: Record<OemInquiry["inquiryType"], string> = {
    "oem-custom": "Gia công OEM / Customize",
    dealer: "Hợp tác Đại lý phân phối",
    project: "Tư vấn Dự án Bếp / Siêu thị",
    general: "Liên hệ tư vấn kỹ thuật",
  };

  const salesSubject = `[${typeLabelMap[inquiry.inquiryType]} - ${inquiry.code}] ${inquiry.customerName}`;
  const salesHtml = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#213242;">
      <div style="background:#015581;color:#fff;padding:18px 24px;">
        <h2 style="margin:0;">Thông tin liên hệ / Hợp tác mới — ${inquiry.code}</h2>
      </div>
      <div style="padding:20px 24px;border:1px solid #e2e8f0;">
        <p><strong>Phân loại:</strong> ${typeLabelMap[inquiry.inquiryType]}</p>
        <p><strong>Họ tên:</strong> ${inquiry.customerName}</p>
        <p><strong>Điện thoại / Zalo:</strong> ${inquiry.phone}</p>
        <p><strong>Email:</strong> ${inquiry.email || "—"}</p>
        <p><strong>Công ty / Đơn vị:</strong> ${inquiry.company || "—"}</p>
        <p><strong>Khu vực:</strong> ${inquiry.province || "—"}</p>
        <p><strong>Quy mô / Sản lượng dự kiến:</strong> ${inquiry.estimatedVolume || "—"}</p>
        <p><strong>Nội dung chi tiết:</strong><br/>${inquiry.specNotes}</p>
        ${inquiry.attachmentRef ? `<p><strong>Link bản vẽ / tài liệu:</strong> ${inquiry.attachmentRef}</p>` : ""}
      </div>
    </div>`;

  const isEn = inquiry.locale === "en";
  const customerSubject = isEn
    ? `[Nhat Phat Refrigeration] Inquiry Confirmation (${inquiry.code})`
    : `[Điện Lạnh Nhật Phát] Xác nhận tiếp nhận thông tin liên hệ (${inquiry.code})`;
  const customerHtml = isEn
    ? `<p>Dear ${inquiry.customerName},</p><p>We have received your inquiry (${inquiry.code}). Our engineering & partnership team at Nhat Phat Refrigeration Factory will contact you shortly via ${inquiry.phone}.</p><p>Hotline/Zalo: ${settings.hotlineIntl} · ${settings.factoryAddressEn}</p>`
    : `<p>Kính gửi anh/chị ${inquiry.customerName},</p><p>Nhà máy Điện Lạnh Nhật Phát đã tiếp nhận thông tin của anh/chị (Mã: <strong>${inquiry.code}</strong>). Bộ phận Kỹ thuật & Tư vấn sẽ liên hệ lại sớm nhất qua SĐT/Zalo ${inquiry.phone}.</p><p>Hotline/Zalo: ${settings.hotlineDisplay} · Nhà máy: ${settings.factoryAddressVi}</p>`;

  if (!resend) {
    console.info(`[EMAIL LOG - INQUIRY ${inquiry.code}] Notify -> ${salesEmail} | Customer -> ${inquiry.email}`);
    return { sent: false, mode: "log" };
  }

  try {
    await resend.emails.send({ from, to: [salesEmail], subject: salesSubject, html: salesHtml });
    if (inquiry.email) {
      await resend.emails.send({ from, to: [inquiry.email], subject: customerSubject, html: customerHtml });
    }
    return { sent: true, mode: "resend" };
  } catch (err) {
    console.error("[RESEND INQUIRY ERROR]", err);
    return { sent: false, mode: "log" };
  }
}
