import { incrementClick, isKnownLinkId } from "@/lib/clicks";

/** POST /api/clicks/:id → 해당 링크 클릭 수 +1, { id, count } 반환 */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!isKnownLinkId(id)) {
    return Response.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const count = await incrementClick(id);
    return Response.json({ id, count });
  } catch (error) {
    console.error(`[POST /api/clicks/${id}]`, error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
