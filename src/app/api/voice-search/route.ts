import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const audio = formData.get("audio") as Blob;

  if (!audio) {
    return NextResponse.json({ error: "No audio provided" }, { status: 400 });
  }

  const backendRes = await fetch("http://localhost:5193/api/audio/upload", {
    method: "POST",
    body: formData,
  });

  if (!backendRes.ok) {
    return NextResponse.json({ error: "Failed to process audio" }, { status: 500 });
  }

  const result = await backendRes.json();
  return NextResponse.json(result);
}
