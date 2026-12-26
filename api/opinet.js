// Vercel 서버 함수: 오피넷 키를 숨기고 CORS 문제를 피하는 중계기
// Vercel > Settings > Environment Variables 에 OPINET_KEY 등록
export default async function handler(req, res) {
  const { x, y, prodcd, radius = "3000" } = req.query;
  if (!process.env.OPINET_KEY) return res.status(500).json({ error: "OPINET_KEY 없음" });
  if (![x, y, radius].every(v => Number.isFinite(Number(v)) && v !== "") || !["B027", "D047"].includes(prodcd))
    return res.status(400).json({ error: "잘못된 요청" });
  const q = new URLSearchParams({ code: process.env.OPINET_KEY.trim(), out: "json", x, y, prodcd,
    radius: String(Math.min(Number(radius), 5000)), sort: "2" });
  try {
    const r = await fetch(`https://www.opinet.co.kr/api/aroundAll.do?${q}`);
    if (!r.ok) throw new Error(r.status);
    res.setHeader("Cache-Control", "s-maxage=600");
    res.status(200).json(await r.json());
  } catch {
    res.status(502).json({ error: "오피넷 호출 실패" });
  }
}
