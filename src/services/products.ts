export async function searchProductsByName(name: string) {
    const response = await fetch(`http://localhost:5193/api/products/search?name=${name}`);
  
    if (!response.ok) {
      if (response.status === 404 || response.status === 400) {
        //нет результатов, не ошибка
        return [];
      }
      throw new Error(`Ошибка поиска продуктов: ${response.status}`);
    } 
    return await response.json();
  }
  
  