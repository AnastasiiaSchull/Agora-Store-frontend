// перевод текста запроса
export async function translateQuery(text: string, locale: string): Promise<string> {
  const res = await fetch("http://localhost:5193/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, locale }),
  });
  if (!res.ok) {
    console.warn("Ошибка перевода");
    return text;
  }
  const data = await res.json();
  return data.translatedText;
}

export async function recognizeSpeechFromAudio(formData: FormData) {
  const res = await fetch("http://localhost:5193/api/audio/upload", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Ошибка распознавания: ${errorText}`);
  }
  return await res.json(); // { text, translatedText }
}
