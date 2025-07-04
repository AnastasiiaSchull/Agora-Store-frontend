import { Subcategory } from "@/types/subcategory";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function fetchSubcategories(): Promise<Subcategory[]> {
  const response = await fetch(`${baseUrl}/api/subcategories`);

  if (!response.ok) {
    throw new Error("Error fetching subcategories.");
  }
  const data: Subcategory[] = await response.json();
  return data;
}

export async function deleteSubcategory(id: number): Promise<boolean> {
  const response = await fetch(`${baseUrl}/api/subcategories/${id}`, {
    method: "DELETE",
  });

  return response.ok;
}