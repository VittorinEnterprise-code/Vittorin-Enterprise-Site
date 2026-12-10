import { SharedAtelier } from "@/components/shared-atelier";

export const dynamic = "force-dynamic";
export default async function ShortAtelier({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return SharedAtelier({ token, basePath: "/a", directProduct: true });
}
