import CategoryPage, { buildCategoryMetadata } from "@/components/hire/CategoryPage";

export const revalidate = 3600;
export const metadata = buildCategoryMetadata("plinths-and-cake-tables");

export default function Page() {
  return <CategoryPage slug="plinths-and-cake-tables" />;
}
