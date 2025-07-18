
export type Store = {
  id: number;
  name: string;
  fundsBalance: number;
};


export async function fetchStores(sellerId: string): Promise<Store[]> {
  try {
    const response = await fetch(`http://localhost:5193/api/stores/${sellerId}/stores`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error("Failed to fetch stores");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching stores:", error);
    return [];
  }
}

