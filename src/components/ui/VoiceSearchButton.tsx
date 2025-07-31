"use client";

import { useEffect, useRef, useState } from "react";
import Recorder from "recorder-js";
import { Mic, MicOff } from "lucide-react";
import { useLocale } from "next-intl";
import { recognizeSpeechFromAudio } from "@/services/multilang-search";
import api from "@/utils/axios";

type Props = {
  setQuery: (q: { display: string; actual: string }) => void; //пропс от SearchBar
  onClear?: () => void;
};

export default function VoiceSearchButton({ setQuery }: Props) {
  const currentLocale = useLocale();

  const [recorder, setRecorder] = useState<Recorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((res) => {
        if (res.state === "denied") {
          alert("Микрофон заблокирован");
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
          streamRef.current.getTracks().forEach((track) => track.stop());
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
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      const newRecorder = new Recorder(audioContext);
      await newRecorder.init(stream);

      audioContextRef.current = audioContext;
      streamRef.current = stream;
      setRecorder(newRecorder);

      await newRecorder.start();
      setIsRecording(true);

      setTimeout(async () => {
        try {
          const { blob } = await newRecorder.stop();
          setIsRecording(false);

          console.log("Размер :", blob.size);

          const formData = new FormData();
          formData.append("audio", blob, "voice.wav");
          formData.append("locale", currentLocale);

          const response = await api.post("/api/translate/audio", formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
          const data = response.data;

          console.log("Распознанный текст:", data.text);
          console.log("перевод:", data.translatedText);

          if (data.translatedText && data.text) {
            const original = data.text.trim().replace(/\.$/, "");
            const translated = data.translatedText.trim().replace(/\.$/, "");
            setQuery({ display: original, actual: translated });
          }
        } catch (error: any) {
          console.warn("Речь не распознана:", error.message);
          alert("Speech could not be recognized. Please try again.");
          setIsRecording(false);
        }
      }, 3000);
    } catch (err) {
      console.error("Ошибка записи:", err);
      setIsRecording(false);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", marginLeft: "10px" }}>
      {isRecording ? (
        <Mic
          color="#dc2626"
          size={23}
          style={{ cursor: "pointer" }}
          onClick={handleClick}
        />
      ) : (
        <MicOff
          color="#555"
          size={23}
          style={{ cursor: "pointer" }}
          onClick={handleClick}
        />
      )}
    </div>
  );
}
