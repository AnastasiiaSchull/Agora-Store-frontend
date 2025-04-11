// fetchStores.ts
export async function fetchStores() {
  try {
    // заменить idSeller
    const response = await fetch('http://localhost:5193/api/stores/1/stores'); 
    if (!response.ok) {
      throw new Error("Failed to fetch stores");
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error fetching stores:", error);
    return [];
  }
}