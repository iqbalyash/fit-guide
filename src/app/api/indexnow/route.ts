import { indexNowKey, indexNowKeyLocation } from "@/lib/indexnow";
import { publicPageUrls } from "@/lib/public-urls";
import { siteUrl } from "@/lib/site";

export async function POST(request: Request) {
  const secret = process.env.INDEXNOW_SECRET;
  const provided = request.headers.get("x-indexnow-secret") ?? "";
  if (!secret || provided !== secret) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const urlList = publicPageUrls();
  const host = new URL(siteUrl).host;
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: indexNowKey,
      keyLocation: indexNowKeyLocation,
      urlList,
    }),
  });

  const body = await response.text();
  return Response.json(
    {
      ok: response.ok,
      status: response.status,
      submitted: urlList.length,
      indexNow: body,
    },
    { status: response.ok ? 200 : 502 },
  );
}
