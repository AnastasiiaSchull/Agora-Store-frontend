export type Category = {
    id: number;
    name: string;
  };
  
  export async function fetchCategories(): Promise<Category[]> {
    const response = await fetch("http://localhost:5193/api/categories");
  
    if (!response.ok) {
      throw new Error("ошибка при получении категорий");
    } 
    const data: Category[] = await response.json(); 
    return data.sort((a, b) => a.name.localeCompare(b.name));
  }
  