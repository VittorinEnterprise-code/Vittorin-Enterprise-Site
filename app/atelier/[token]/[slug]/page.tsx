import { SharedAtelier } from "@/components/shared-atelier";
export const dynamic = "force-dynamic";
export default async function SharedAtelierProduct({ params }: { params: Promise<{ token: string; slug: string }> }) {
  const { token, slug } = await params;
  return SharedAtelier({ token, basePath: "/atelier", slug });
}
