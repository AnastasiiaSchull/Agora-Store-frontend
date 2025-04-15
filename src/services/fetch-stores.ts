// src/services/fetch-stores.ts

export type Store = {
  id: number;
  name: string;
};

export async function fetchStores(): Promise<Store[]> {
  try {
    const response = await fetch('http://localhost:5193/api/stores/1/stores', {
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
