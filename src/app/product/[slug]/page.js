import { Suspense } from "react";
import { notFound } from "next/navigation";
import { jacketProducts, getProductBySlug } from "@/data/products";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return jacketProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found — Blamo" };
  }

  return {
    title: `${product.name} — Blamo`,
    description: product.description,
  };
}

async function ProductContent({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white py-16 px-6 max-w-7xl mx-auto">
          <div className="h-[520px] rounded-2xl bg-neutral-100 animate-pulse" />
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
