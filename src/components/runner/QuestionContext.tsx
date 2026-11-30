import { useState } from "react";
import type { Locale, Question } from "@/lib/types";

export function QuestionContext({ question, lang, review = false }: { question: Question; lang: Locale; review?: boolean }) {
  const [audioFailed, setAudioFailed] = useState(false);
  const { passage, audio, language } = question;
  if (!passage && !audio) return null;

  return (
    <div className="mt-4 rounded-2xl border border-line bg-surface-2 p-4 sm:p-5">
      {passage && <p lang={language} className="whitespace-pre-line text-base leading-relaxed text-ink-2">{passage}</p>}
      {audio && (
        <>
          <p className="mb-2 text-sm font-medium text-ink-2">{lang === "ru" ? "Аудирование" : "Listening"}</p>
          <audio
            aria-label={lang === "ru" ? "Английская аудиозапись" : "English listening recording"}
            className="w-full max-w-md"
            controls
            preload="none"
            src={audio.src}
            onError={() => setAudioFailed(true)}
          />
          {audioFailed && (
            <p role="status" className="mt-2 text-sm text-ink-2">
              {lang === "ru" ? "Аудио не загрузилось. Проверьте подключение." : "The audio could not load. Check your connection."}
            </p>
          )}
          {review && (
            <details className="mt-3 text-sm text-ink-2">
              <summary className="cursor-pointer font-medium">{lang === "ru" ? "Текст записи" : "Transcript"}</summary>
              <p lang={language} className="mt-2 whitespace-pre-line text-base leading-relaxed">{audio.transcript}</p>
            </details>
          )}
        </>
      )}
    </div>
  );
}
