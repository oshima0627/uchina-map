import { InFeedOfferCard } from "@/components/ads/in-feed-offer-card";
import { relatedOffersFor } from "@/lib/related-offers";
import type { Spot } from "@/lib/types";

/**
 * スポット詳細の「あわせてチェック」PR セクション（楽天トラベル体験・既存オファーのみ、最大1件）。
 * 本文（Q&A）の後・関連スポットの前に置く。
 * 広告であることは見出しの「PR」ラベルと、カード直下の12px・通常コントラストの注記で明示する。
 * リンクは InFeedOfferCard を再利用（rel="sponsored nofollow noopener noreferrer"）。
 */
export function RelatedOffersSection({ spot }: { spot: Spot }) {
  const offers = relatedOffersFor(spot);
  if (offers.length === 0) return null;

  return (
    <section
      className="mb-10 rounded-2xl border border-hibiscus/25 bg-sand-light/70 p-4"
      aria-label="あわせてチェック（PR）"
      data-section="related-offers"
    >
      <div className="mb-1 flex items-center gap-2">
        <h2 className="text-lg font-bold text-charcoal">あわせてチェック</h2>
        <span className="inline-flex items-center rounded-md bg-hibiscus px-2 py-0.5 text-xs font-black tracking-wider text-white">
          PR
        </span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-charcoal/85">
        雨の日やこのあとに行く候補として、近くの有料の体験・施設のチケットを紹介します。
      </p>
      <div className="w-full max-w-md">
        {offers.map(({ offer, description }) => (
          <InFeedOfferCard key={offer.id} offer={{ ...offer, description }} />
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-charcoal/85">
        【PR】アフィリエイト広告を含みます。上のリンクは楽天トラベル（楽天アフィリエイト）への広告リンクで、
        リンク先で予約・購入されると当サイトに紹介料が支払われることがあります。
        料金・空き状況・受付状況はリンク先でご確認ください。
      </p>
    </section>
  );
}
