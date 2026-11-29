import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/data/profile";

/** clicks 컬렉션 문서: _id는 링크 id(profile.ts의 links[].id) */
type ClickDoc = { _id: string; count: number };

export type ClickCounts = Record<string, number>;

async function clicksCollection() {
  const client = await getMongoClient();
  // DB 이름은 MONGODB_URI 경로(/linknamu)에서 가져옴
  return client.db().collection<ClickDoc>("clicks");
}

/** profile에 등록된 링크 id인지 확인 (임의의 문서가 생기지 않도록) */
export function isKnownLinkId(id: string): boolean {
  return profile.links.some((link) => link.id === id);
}

/** 모든 링크의 클릭 수를 한 번에 가져옴. 아직 클릭 기록이 없는 링크는 0 */
export async function getClickCounts(): Promise<ClickCounts> {
  const ids = profile.links.map((link) => link.id);
  const docs = await (await clicksCollection()).find({ _id: { $in: ids } }).toArray();

  const counts: ClickCounts = Object.fromEntries(ids.map((id) => [id, 0]));
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}

/** 링크 클릭 수를 1 올리고, 올라간 뒤의 값을 돌려줌 (문서가 없으면 새로 만듦) */
export async function incrementClick(id: string): Promise<number> {
  const doc = await (await clicksCollection()).findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
