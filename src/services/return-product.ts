export async function returnProduct(form: FormData): Promise<string> {
  const response = await fetch("http://localhost:5193/api/return", {
    method: "POST",
    body: form 
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Unknown error occurred");
  }

  const result = await response.json();
  return result.message || "Message sent successfully!";
}

