import { notFound } from "next/navigation";
import { getD1Binding } from "@/db";
import { ensureAtelierSchema, loadAtelierContent, readAtelierGrant, visibleAtelierContent } from "@/lib/atelier-store";
import { getPublicCheckoutProductBySlug, isProductionCommerceEnabled } from "@/lib/commerce";
import { Storefront } from "./storefront";
import { CheckoutClient } from "./checkout-client";

/** Short and legacy routes use the same grant, visibility and checkout checks. */
export async function SharedAtelier({ token, basePath, slug, directProduct = false }: {
  token: string; basePath: "/a" | "/atelier"; slug?: string; directProduct?: boolean;
}) {
  await ensureAtelierSchema();
  const grant = await readAtelierGrant(getD1Binding(), token);
  if (!grant) notFound();
  const content = visibleAtelierContent(await loadAtelierContent(), grant);
  const storefrontPath = `${basePath}/${token}`;
  if (slug !== undefined || (directProduct && grant.productId)) {
    const preview = content.products.find((p) => slug !== undefined ? p.slug === slug : p.id === grant.productId);
    if (!preview) notFound();
    const product = await getPublicCheckoutProductBySlug(preview.slug, token);
    return <CheckoutClient product={product || preview} commerceEnabled={Boolean(product) && isProductionCommerceEnabled()} atelierKey={token} storefrontPath={storefrontPath} />;
  }
  return <Storefront content={content} commerceEnabled={isProductionCommerceEnabled()} atelierPath={storefrontPath} />;
}
