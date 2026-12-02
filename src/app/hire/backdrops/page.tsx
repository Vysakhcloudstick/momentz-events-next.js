import CategoryPage, { buildCategoryMetadata } from "@/components/hire/CategoryPage";

export const revalidate = 3600;
export const metadata = buildCategoryMetadata("backdrops");

export default function Page() {
  return <CategoryPage slug="backdrops" />;
}
