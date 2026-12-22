import { ArrowRight } from "lucide-react";
import type { AffiliateOffer } from "@/data/affiliateOffers";
import { cn } from "@/lib/utils";

/** リンク先と一致するサービス名。価格・割引・キャンペーンは書かない。 */
const SERVICE_NAME = "楽天トラベル 観光体験";
const CTA_LABEL = "体験チケットを見る";

/**
 * 一覧・「あわせてチェック」共通の PR カード。
 * 通常の SpotCard（白背景・細い枠）と分け、PRバッジ・サービス名・CTA を出す。
 */
export function InFeedOfferCard({
  offer,
  className,
}: {
  offer: AffiliateOffer;
  className?: string;
}) {
  const isPhoto = offer.provider === "rakuten";
  return (
    <div className={cn("relative", className)} data-ad="in-feed-offer" data-offer-id={offer.id}>
      <a
        href={offer.href}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        referrerPolicy="no-referrer-when-downgrade"
        aria-label={`PR: ${offer.label}（${SERVICE_NAME}）`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-hibiscus bg-sand-light shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-pop"
      >
        <div className="relative h-32 overflow-hidden bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element -- 広告画像 */}
          <img
            src={offer.imageSrc}
            alt=""
            loading="lazy"
            decoding="async"
            width={offer.width}
            height={offer.height}
            className={cn(
              "absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-105",
              isPhoto ? "object-cover" : "object-contain p-1",
            )}
          />
          <span className="absolute top-3 left-3 inline-flex items-center rounded-md bg-hibiscus px-2.5 py-1 text-[11px] font-black tracking-wider text-white shadow-sm">
            PR
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <p className="text-[11px] font-bold tracking-wide text-hibiscus">{SERVICE_NAME}</p>
          <h3 className="font-bold leading-tight tracking-tight text-balance text-charcoal">
            {offer.label}
          </h3>
          <p className="line-clamp-2 text-xs text-charcoal/70">{offer.description}</p>
          <span className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-hibiscus px-3 text-sm font-bold text-white shadow-sm transition-colors group-hover:bg-hibiscus/90">
            {CTA_LABEL}
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden />
          </span>
          <p className="pt-0.5 text-[10.5px] text-charcoal/55">楽天トラベル・広告</p>
        </div>
      </a>
      {offer.impressionSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={offer.impressionSrc}
          width={1}
          height={1}
          alt=""
          className="absolute h-px w-px opacity-0"
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}
