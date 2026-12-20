import Link from "next/link";
import { SPOTS } from "@/data/spots";
import {
  AGE_HEADINGS,
  collectionPath,
  spotsByAge,
  spotsByCategory,
  spotsByFeature,
} from "@/lib/spot-collections";
import {
  AGE_LABELS,
  CATEGORY_LABELS,
  CITY_LABELS,
  type AgeTag,
  type Spot,
} from "@/lib/types";
import { formatDuration } from "@/lib/utils";

/**
 * `/recommend/` の初期HTMLに載せる本文。
 *
 * 条件選択フォームはクライアント側で結果を出すため、ボタンを押す前の静的HTMLは
 * ナビとフォームだけになっていた。検索エンジンからは中身の薄いページに見えるので、
 * 定番スポットと選び方をサーバー描画で先に出す。件数・設備はすべて SPOTS から取る。
 */

/** 子連れの定番として初期表示するスポット。事実は spots.ts の各フィールドだけを使う。 */
const FEATURED_SPOT_IDS = [
  "motobu-churaumi-aquarium",
  "motobu-kaiyohaku-park",
  "okinawa-kodomonokuni",
  "naha-okimu",
  "kitanakagusuku-aeon-rycom",
] as const;

function featuredSpots(): Spot[] {
  return FEATURED_SPOT_IDS.map((id) => SPOTS.find((s) => s.id === id)).filter(
    (s): s is Spot => s != null,
  );
}

function featureLabels(spot: Spot): string[] {
  const labels: string[] = [];
  if (spot.features.hasNursingRoom) labels.push("授乳室");
  if (spot.features.hasDiaperTable) labels.push("オムツ替え台");
  if (spot.features.rainOk) labels.push("雨OK");
  if (spot.features.isIndoor) labels.push("屋内");
  if (spot.features.strollerRental) labels.push("ベビーカー貸出");
  if (spot.features.hasPlayground) labels.push("遊具");
  return labels;
}

function parkingPhrase(spot: Spot): string | null {
  // parkingFree は既定値が true のスポットがあるため、出典つきメモがあるときだけ料金に触れる。
  if (!spot.parkingNote) return null;
  if (spot.features.hasParking && spot.features.parkingFree) return "駐車場無料";
  if (spot.features.hasParking) return "駐車場あり";
  return null;
}

export function RecommendGuide() {
  const spots = featuredSpots();
  const rainSpots = spotsByFeature("rainOk");
  const nursingSpots = spotsByFeature("hasNursingRoom");
  const beachSpots = spotsByCategory("beach");
  const parkSpots = spotsByCategory("park");
  const aquariumSpots = spotsByCategory("aquarium");
  const indoorPlay = spotsByCategory("indoor");
  const typhoonCount = SPOTS.filter((s) => s.features.typhoonOk).length;
  const indoorCount = SPOTS.filter((s) => s.features.isIndoor).length;
  const age0 = spotsByAge("0");
  const age0Nursing = age0.filter((s) => s.features.hasNursingRoom).length;
  const age0Rain = age0.filter((s) => s.features.rainOk).length;

  return (
    <div className="mt-10 space-y-10">
      <section>
        <h2 className="text-xl md:text-2xl font-black text-charcoal tracking-tight">
          沖縄の子連れ定番おすすめスポット
        </h2>
        <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
          条件を選ぶ前でも、まずは沖縄本島でよく候補に上がる子連れスポットを確認できます。掲載は当サイトのスポットデータ（全{SPOTS.length}件）にある名称・エリア・設備・滞在目安だけを使っています。天気や年齢に合わせた提案は、上の「おすすめを見る」から出せます。
        </p>
        <ul className="mt-5 space-y-4">
          {spots.map((spot) => {
            const features = featureLabels(spot);
            const parking = parkingPhrase(spot);
            return (
              <li
                key={spot.id}
                className="rounded-2xl bg-card border border-border p-4 md:p-5"
              >
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-primary-700">
                  {CITY_LABELS[spot.city]} ・ {CATEGORY_LABELS[spot.category]}
                </p>
                <h3 className="mt-1 text-base md:text-lg font-bold text-charcoal">
                  <Link
                    href={`/spots/${spot.id}/`}
                    className="hover:text-primary-700 hover:underline"
                  >
                    {spot.name}
                  </Link>
                </h3>
                <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
                  {spot.description}
                </p>
                <p className="text-xs text-charcoal/70 mt-2 leading-relaxed">
                  対象年齢の目安は
                  {spot.ageTags.map((age) => AGE_LABELS[age]).join("・")}
                  。滞在目安は{formatDuration(spot.durationMin)}
                  {spot.price?.free
                    ? "。入場無料"
                    : spot.price
                      ? `。大人${spot.price.adult.toLocaleString()}円${
                          spot.price.freeUnder != null
                            ? `、${spot.price.freeUnder}歳未満は無料`
                            : ""
                        }`
                      : ""}
                  。
                  {features.length > 0 ? ` ${features.join("・")}。` : ""}
                  {parking ? ` ${parking}。` : ""}
                </p>
                {spot.highlights.length > 0 && (
                  <p className="text-xs text-charcoal/65 mt-1">
                    特徴: {spot.highlights.join("、")}
                  </p>
                )}
                <Link
                  href={`/spots/${spot.id}/`}
                  className="inline-flex mt-3 text-sm font-bold text-primary-700 hover:underline"
                >
                  {spot.name}の子連れ情報を見る
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="text-sm text-charcoal/75 mt-4">
          ほかの候補は
          <Link href="/spots/" className="font-bold text-primary-700 hover:underline">
            スポット一覧
          </Link>
          や
          <Link href="/map/" className="font-bold text-primary-700 hover:underline">
            地図
          </Link>
          からも探せます。
        </p>
      </section>

      <section>
        <h2 className="text-xl md:text-2xl font-black text-charcoal tracking-tight">
          沖縄の子連れおでかけの選び方
        </h2>
        <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
          沖縄の子連れおでかけは、天気と年齢で候補が大きく変わります。晴れの日は屋外の公園やビーチ、雨の日は屋内施設、赤ちゃん連れは授乳室とオムツ替えの有無を先に見ると選びやすくなります。件数はデータで「あり」と明示しているものだけを数えています。
        </p>

        <h3 className="text-base font-bold text-charcoal mt-6">晴れの日の選び方</h3>
        <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
          晴れの日は、体を動かせる公園（{parkSpots.length}件）やビーチ（{beachSpots.length}件）が候補になります。水族館・動物の施設（{aquariumSpots.length}件）は屋内展示があるところも多く、日差しが強い日の休憩先としても使えます。ビーチは屋外のため、遊泳期間や天候は各施設の公式情報で確認してください。
        </p>
        <ul className="mt-2 text-sm text-charcoal/80 space-y-1">
          <li>
            ・
            <Link
              href={collectionPath.category("park")}
              className="font-bold text-primary-700 hover:underline"
            >
              公園の一覧
            </Link>
            （{parkSpots.length}件）
          </li>
          <li>
            ・
            <Link
              href={collectionPath.category("beach")}
              className="font-bold text-primary-700 hover:underline"
            >
              ビーチの一覧
            </Link>
            （{beachSpots.length}件）
          </li>
          <li>
            ・
            <Link
              href={collectionPath.category("aquarium")}
              className="font-bold text-primary-700 hover:underline"
            >
              水族館・動物の一覧
            </Link>
            （{aquariumSpots.length}件）
          </li>
        </ul>

        <h3 className="text-base font-bold text-charcoal mt-6">雨の日の選び方</h3>
        <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
          雨の日でも利用できるとしているスポットは{rainSpots.length}件、屋内の施設は{indoorCount}件あります。屋内遊び場は{indoorPlay.length}件です。台風並みの強風のときにも使えるとしている施設は{typhoonCount}件で、雨の日一覧のページでも案内しています。上のレコメンドでは、雨予報の日は屋内・雨OKのスポットを優先します。
        </p>
        <ul className="mt-2 text-sm text-charcoal/80 space-y-1">
          <li>
            ・
            <Link
              href={collectionPath.feature("rainOk")}
              className="font-bold text-primary-700 hover:underline"
            >
              雨の日でも遊べる一覧
            </Link>
            （{rainSpots.length}件）
          </li>
          <li>
            ・
            <Link
              href={collectionPath.category("indoor")}
              className="font-bold text-primary-700 hover:underline"
            >
              屋内遊び場の一覧
            </Link>
            （{indoorPlay.length}件）
          </li>
          <li>
            ・
            <Link
              href={collectionPath.feature("hasNursingRoom")}
              className="font-bold text-primary-700 hover:underline"
            >
              授乳室のある一覧
            </Link>
            （{nursingSpots.length}件）
          </li>
        </ul>

        <h3 className="text-base font-bold text-charcoal mt-6">年齢別の選び方</h3>
        <p className="text-sm text-charcoal/80 mt-2 leading-relaxed">
          年齢の区切りはサイトの年齢タグ（0歳、1〜3歳、4〜6歳、小学生）に合わせています。0〜1歳は授乳とオムツ替え、2〜3歳は短い滞在と屋内の遊び場、4歳以上は遊具や体験施設、という見方がしやすいです。対象年齢は目安なので、月齢や体調に合わせて選んでください。
        </p>

        <AgeGuide
          age="0"
          title="0〜1歳（0歳の赤ちゃん）"
          body={`0歳の赤ちゃんと行ける目安のスポットは${age0.length}件です。このうち授乳室があるのは${age0Nursing}件、雨の日にも使えるのは${age0Rain}件です。授乳室・オムツ替え台・ベビーカーでの回りやすさを各スポットのページで確認できます。`}
        />
        <AgeGuide
          age="1-3"
          title="2〜3歳（1〜3歳）"
          body={`1〜3歳と行けるスポットは${spotsByAge("1-3").length}件です。歩き始めの時期は、滞在目安が短めの施設や、雨の日に使える屋内の遊び場が候補になります。`}
        />
        <AgeGuide
          age="4-6"
          title="4歳以上（4〜6歳・小学生）"
          body={`4〜6歳と行けるスポットは${spotsByAge("4-6").length}件、小学生と行けるスポットは${spotsByAge("school").length}件です。大型遊具のある公園、水族館、体験できる施設が中心です。`}
          extraAge="school"
        />
      </section>
    </div>
  );
}

function AgeGuide({
  age,
  title,
  body,
  extraAge,
}: {
  age: AgeTag;
  title: string;
  body: string;
  extraAge?: AgeTag;
}) {
  return (
    <div className="mt-4 rounded-2xl bg-white border border-border p-4">
      <h4 className="text-sm font-bold text-charcoal">{title}</h4>
      <p className="text-sm text-charcoal/80 mt-1.5 leading-relaxed">{body}</p>
      <p className="text-sm mt-2">
        <Link
          href={collectionPath.age(age)}
          className="font-bold text-primary-700 hover:underline"
        >
          {AGE_HEADINGS[age]}スポット一覧
        </Link>
        {extraAge && (
          <>
            {" ・ "}
            <Link
              href={collectionPath.age(extraAge)}
              className="font-bold text-primary-700 hover:underline"
            >
              {AGE_HEADINGS[extraAge]}スポット一覧
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
