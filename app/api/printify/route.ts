import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.PRINTIFY_API_TOKEN;
  const shopId = process.env.PRINTIFY_SHOP_ID;

  if (!apiKey || !shopId) {
    // Return mock data if keys are missing for development preview
    return NextResponse.json({
      data: [
        { id: "1", title: "Premium T-Shirt", images: [{ src: "https://placehold.co/400x400?text=T-Shirt" }], price: 2999 },
        { id: "2", title: "Eco Tote Bag", images: [{ src: "https://placehold.co/400x400?text=Bag" }], price: 1999 },
        { id: "3", title: "Ceramic Mug", images: [{ src: "https://placehold.co/400x400?text=Mug" }], price: 1499 },
        { id: "4", title: "Hoodie", images: [{ src: "https://placehold.co/400x400?text=Hoodie" }], price: 4999 },
      ]
    });
  }

  try {
    const response = await fetch(`https://api.printify.com/v1/shops/${shopId}/products.json`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Printify API Error: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
