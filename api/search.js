export default async function handler(req, res) {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: "Missing q parameter" });
  }

  // ---------------------------
  // 🔻 여기에 선생님의 인증번호와 API키만 넣으면 됩니다
  // ---------------------------
  const key = "60957DED74A0A787C87278FF52F47614";          
  // ---------------------------

  const apiUrl =
    "http://stdict.korean.go.kr/api/search.do?" +
    new URLSearchParams({
      certkey_no,
      key,
      req_type: "json",
      type_search: "search",
      q,
    }).toString();

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.toString() });
  }
}
