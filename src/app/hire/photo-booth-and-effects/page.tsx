import CategoryPage, { buildCategoryMetadata } from "@/components/hire/CategoryPage";

export const revalidate = 3600;
export const metadata = buildCategoryMetadata("photo-booth-and-effects");

export default function Page() {
  return <CategoryPage slug="photo-booth-and-effects" />;
}
