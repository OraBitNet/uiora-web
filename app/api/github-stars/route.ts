export async function GET() {
  try {
    const response = await fetch("https://api.github.com/repos/OraBitNet/uiora", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    const data = response.ok ? await response.json() : null;
    const stars = data?.stargazers_count;
    if (!Number.isSafeInteger(stars) || stars < 0) {
      return Response.json({ stars: null }, { status: 502 });
    }
    return Response.json(
      { stars },
      { headers: { "Cache-Control": "public, max-age=600, stale-while-revalidate=3600" } },
    );
  } catch {
    return Response.json({ stars: null }, { status: 503 });
  }
}
