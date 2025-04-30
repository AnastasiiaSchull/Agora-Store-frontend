"use client";

import { useEffect, useRef, useState } from "react";
import Recorder from "recorder-js";
import { useRouter, usePathname } from "next/navigation";
import { Mic, MicOff } from "lucide-react";
import { useLocale } from "next-intl";

type Props = {
  setQuery: (q: { display: string; actual: string }) => void; //пропс от SearchBar
  onClear?: () => void;
};

  export default function VoiceSearchButton({ setQuery }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  //const currentLocale = pathname.split("/")[1];
  const currentLocale = useLocale();

  const [recorder, setRecorder] = useState<Recorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    navigator.permissions?.query({ productName: 'microphone' as PermissionName }).then((res) => {
      if (res.state === 'denied') {
        alert('Микрофон заблокирован');
      }
    });
  }, []);
  
const handleClick = async () => {
  if (isRecording) {
    // пользователь нажал ещё раз, пока идёт запись -> остановим всё
    try {
      if (recorder) {
        await recorder.stop();
        setRecorder(null);
      }

      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }

      setIsRecording(false);
      console.log("Запись отменена пользователем");
    } catch (err) {
      console.error("Ошибка при остановке записи:", err);
    }

    return;
  }

  // запускаем запись
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const newRecorder = new Recorder(audioContext);
    await newRecorder.init(stream);

    audioContextRef.current = audioContext;
    streamRef.current = stream;
    setRecorder(newRecorder);

    await newRecorder.start();
    setIsRecording(true);

    setTimeout(async () => {
      const { blob } = await newRecorder.stop();
      setIsRecording(false);

      const formData = new FormData();
      formData.append("audio", blob, "voice.wav");
      formData.append("locale", currentLocale);

      const res = await fetch("http://localhost:5193/api/audio/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Распознанный текст:", data.text);
      console.log("перевод:", data.translatedText);

      if (data.translatedText && data.text) {
        const original = data.text.trim().replace(/\.$/, "");
        const translated = data.translatedText.trim().replace(/\.$/, "");
              setQuery({ display: original, actual: translated });
      }

      // if (data.translatedText) {
      //   const cleaned = data.translatedText.trim().replace(/\.$/, "");
      //   setQuery(cleaned);
      //   if (cleaned === "") {
      //     setIsRecording(false);
      //   }
      // }
    }, 3000);
  } catch (err) {
    console.error("Ошибка записи:", err);
    setIsRecording(false);
  }
};

  return (
    <div style={{ display: "flex", alignItems: "center", marginLeft: "10px" }}>
      {isRecording ? (
        <Mic color="#dc2626" size={28} style={{ cursor: "pointer" }} onClick={handleClick} />
      ) : (
        <MicOff color="#555" size={28} style={{ cursor: "pointer" }} onClick={handleClick} />
      )}
    </div>
  );
}
