"use client";

import { wordOfTheDay } from "@/lib/mock-catalog";
import { catalogApi } from "@/lib/api/services";
import { useApiData } from "@/hooks/useApiData";
import type { WordOfTheDay } from "@/lib/api/types";

export default function WordStrip() {
  const { data } = useApiData<WordOfTheDay>(
    () => catalogApi.getWordOfTheDay(),
    wordOfTheDay
  );

  return (
    <div className="mx-4 mt-4 flex items-center justify-between rounded-xl bg-[#d9e8ed]/50 border border-[#d9e8ed] px-4 py-3">
      <div>
        <p className="text-[9px] font-semibold text-[#1a3a6e]/60 uppercase tracking-wide">
          Word of the Day
        </p>
        <p className="text-sm font-bold text-[#1a3a6e] mt-0.5" dir="ltr">
          {data.word}
        </p>
      </div>
      <div className="text-left" dir="ltr">
        <p className="text-[10px] text-gray-400">{data.phonetic}</p>
        <p className="text-xs text-gray-600 mt-0.5">{data.meaning}</p>
      </div>
    </div>
  );
}
