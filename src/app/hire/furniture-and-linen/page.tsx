import CategoryPage, { buildCategoryMetadata } from "@/components/hire/CategoryPage";

export const revalidate = 3600;
export const metadata = buildCategoryMetadata("furniture-and-linen");

export default function Page() {
  return <CategoryPage slug="furniture-and-linen" />;
}
