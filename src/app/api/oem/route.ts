import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { sendOemInquiryEmails } from "@/lib/email";
import { createOemInquiry, listOemInquiries } from "@/lib/store";
import { generateCode } from "@/lib/utils";
import type { Locale, OemInquiry, OemInquiryType } from "@/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await listOemInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    inquiryType?: OemInquiryType;
    customerName?: string;
    phone?: string;
    email?: string;
    company?: string;
    province?: string;
    estimatedVolume?: string;
    specNotes?: string;
    attachmentRef?: string;
    locale?: Locale;
  };

  if (!body.customerName?.trim() || !body.phone?.trim()) {
    return NextResponse.json({ error: "Vui lòng nhập Họ tên và Số điện thoại" }, { status: 400 });
  }

  const inquiry: OemInquiry = {
    id: `oem-${Date.now()}`,
    code: generateCode(body.inquiryType === "dealer" ? "DLR" : "OEM"),
    inquiryType: body.inquiryType || "oem-custom",
    customerName: body.customerName.trim(),
    phone: body.phone.trim(),
    email: (body.email || "").trim(),
    company: (body.company || "").trim(),
    province: (body.province || "").trim(),
    estimatedVolume: (body.estimatedVolume || "").trim(),
    specNotes: (body.specNotes || "").trim(),
    attachmentRef: body.attachmentRef?.trim() || undefined,
    locale: body.locale === "en" ? "en" : "vi",
    status: "new",
    createdAt: new Date().toISOString(),
  };

  await createOemInquiry(inquiry);
  const emailResult = await sendOemInquiryEmails(inquiry);

  return NextResponse.json({ ok: true, inquiry, email: emailResult }, { status: 201 });
}
