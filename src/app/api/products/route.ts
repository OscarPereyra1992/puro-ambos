
import { prisma } from "@/app/lib/prima";
import { NextResponse } from "next/server";

export async function GET() {
  const products = await prisma.product.findMany();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newProduct = await prisma.product.create({
    data: body,
  });
  return NextResponse.json(newProduct);
}