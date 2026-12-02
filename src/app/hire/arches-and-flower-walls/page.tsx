import CategoryPage, { buildCategoryMetadata } from "@/components/hire/CategoryPage";

export const revalidate = 3600;
export const metadata = buildCategoryMetadata("arches-and-flower-walls");

export default function Page() {
  return <CategoryPage slug="arches-and-flower-walls" />;
}
