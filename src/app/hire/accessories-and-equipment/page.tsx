import CategoryPage, { buildCategoryMetadata } from "@/components/hire/CategoryPage";

export const revalidate = 3600;
export const metadata = buildCategoryMetadata("accessories-and-equipment");

export default function Page() {
  return <CategoryPage slug="accessories-and-equipment" />;
}
