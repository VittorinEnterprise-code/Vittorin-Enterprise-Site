import { SharedAtelier } from "@/components/shared-atelier";

export const dynamic = "force-dynamic";
export default async function ShortAtelierProduct({ params }: { params: Promise<{ token: string; slug: string }> }) {
  const { token, slug } = await params;
  return SharedAtelier({ token, basePath: "/a", slug });
}
