import { FeedbackFormData } from "@/types/feedback";

export async function sendFeedback(data: FeedbackFormData): Promise<string> {
  const response = await fetch("http://localhost:5193/api/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Unknown error occurred");
  }

  const result = await response.json();
  return result.message || "Feedback sent successfully!";
}
