export async function GetUserAddresses(userId: number): Promise<AddressWithUser[]> {
    try {

        const response = await fetch(`http://localhost:5193/api/addresses/user/${userId}`);

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }
        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error fetching stores:", error);
        return [];
    }

}