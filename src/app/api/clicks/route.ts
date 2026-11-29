import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";

/** GET /api/clicks → { counts: { [linkId]: number } } */
export async function GET() {
  // 빌드 때 미리 렌더링하지 않고 항상 요청 시점의 값을 읽음
  await connection();

  try {
    const counts = await getClickCounts();
    return Response.json({ counts }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[GET /api/clicks]", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
