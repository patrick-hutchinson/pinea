// TEMPORARY: logs client-side crash reports from ClientErrorReporter to the Vercel runtime logs.
export default function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }

  let report = req.body;
  if (typeof report === "string") {
    try {
      report = JSON.parse(report);
    } catch {
      report = { raw: report.slice(0, 2000) };
    }
  }

  console.error("[client-error]", JSON.stringify(report).slice(0, 12000));
  res.status(204).end();
}
