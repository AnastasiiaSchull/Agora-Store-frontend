export async function searchProductsByName(name: string) {
    const response = await fetch(`http://localhost:5193/api/products/search?name=${name}`);
  
    if (!response.ok) {
      throw new Error(`Ошибка поиска продуктов: ${response.status}`);
    } 
    return await response.json();
  }
  
  