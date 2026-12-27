import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, inquiryType, orderRef, message } = body;

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !message?.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    await connectDB();

    const inquiry = await Inquiry.create({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      inquiryType: inquiryType?.trim() || "Complaint",
      orderRef: orderRef?.trim() || "",
      message: message.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been submitted successfully.",
        inquiryId: inquiry._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Inquiry POST error:", error);
    return NextResponse.json(
      {
        error:
          error?.message || "Failed to submit your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
