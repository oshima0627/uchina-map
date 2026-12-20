import { Sparkles } from "lucide-react";
import { RecommendClient } from "./recommend-client";
import { RecommendGuide } from "./recommend-guide";
import { AdSlot } from "@/components/ads/ad-slot";
import { ADSENSE_SLOTS } from "@/lib/ads";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "今日どこ？",
  description:
    "今日の沖縄の天気・子どもの年齢・滞在時間から、ぴったりのお出かけ先をレコメンド。雨の日は屋内、晴れならビーチや公園を自動で提案します。",
  path: "/recommend/",
});

export default function RecommendPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <header className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-[11px] font-bold tracking-[0.18em] uppercase">
          <Sparkles className="w-3 h-3" strokeWidth={2.25} />
          Today
        </span>
        {/* h1「今日どこ？」だけでは何のページか検索エンジンに伝わらない。
            title 側の内容に寄せて主題を含める。 */}
        <h1 className="text-2xl md:text-3xl font-black text-charcoal mt-2 tracking-tight">
          今日どこ？沖縄の子連れおでかけ先レコメンド
        </h1>
        <p className="text-sm text-charcoal/75 mt-1">
          条件を選ぶと、今日の天気を加味したおすすめスポットが見つかります。
        </p>
        <p className="text-sm text-charcoal/75 mt-2 leading-relaxed">
          子どもの年齢・滞在時間・エリアを選ぶと、那覇の今日の天気も加味して候補を出します。ボタンを押す前でも、下の定番スポットと選び方ガイドから行き先を探せます。
        </p>
      </header>

      <RecommendClient />
      {/* ボタン押下前の静的HTMLにも本文を載せる。ソフト404対策。 */}
      <RecommendGuide />
      {/* 提案結果より下に置く。条件選択と結果の間には入れない */}
      <AdSlot slot={ADSENSE_SLOTS.content} className="mt-10" />
    </div>
  );
}
