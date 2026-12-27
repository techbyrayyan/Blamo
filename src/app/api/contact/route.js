import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      city,
      address,
      jacketName,
      size,
      quantity,
      totalPrice,
      message,
    } = body;

    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !address?.trim() ||
      !jacketName?.trim() ||
      !size?.trim() ||
      !message?.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const parsedQty = Math.max(1, Number(quantity) || 1);
    const parsedTotal = Number(totalPrice) || parsedQty * 6000;

    await connectDB();

    const contact = await Contact.create({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city?.trim() || "",
      address: address.trim(),
      jacketName: jacketName.trim(),
      size: size.trim(),
      quantity: parsedQty,
      totalPrice: parsedTotal,
      message: message.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Contact form submitted successfully.",
        contactId: contact._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact POST error:", error);
    return NextResponse.json(
      {
        error:
          error?.message || "Failed to save contact submission. Please try again.",
      },
      { status: 500 }
    );
  }
}
