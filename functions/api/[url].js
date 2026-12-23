// Proxy tới NewsAPI: giữ khoá API ở phía server (biến bí mật NEWS_API_KEY của Cloudflare Pages),
// chỉ cho gọi vài endpoint đã biết và không trả lại bất kỳ thông tin nội bộ nào.
const NEWS_API = 'https://newsapi.org/v2/';
const ALLOWED_PATHS = new Set(['/v2/top-headlines', '/v2/top-headlines/sources', '/v2/everything']);
const ALLOWED_PARAMS = new Set([
  'category',
  'sources',
  'domains',
  'country',
  'language',
  'q',
  'page',
  'pageSize',
]);
const CACHE_SECONDS = 300; // giảm số lần gọi NewsAPI (gói miễn phí giới hạn lượt gọi mỗi ngày)

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {'Content-Type': 'application/json', ...extra},
  });
}

/** Trả về URL NewsAPI hợp lệ (chỉ endpoint và tham số cho phép) hoặc null. */
export function buildTarget(raw) {
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  let url;
  try {
    url = new URL(decoded, NEWS_API);
  } catch {
    return null;
  }
  if (url.origin !== 'https://newsapi.org' || !ALLOWED_PATHS.has(url.pathname)) return null;

  const target = new URL(url.pathname, url.origin);
  for (const [key, value] of url.searchParams) {
    if (ALLOWED_PARAMS.has(key)) target.searchParams.append(key, value);
  }
  return target;
}

export async function onRequestGet({params, env}) {
  if (!env.NEWS_API_KEY) return json({message: 'Server is missing NEWS_API_KEY'}, 500);

  const target = buildTarget(params.url);
  if (!target) return json({message: 'Unsupported request'}, 400);

  try {
    // NewsAPI từ chối yêu cầu không có User-Agent (trước đây User-Agent của trình duyệt được chuyển tiếp).
    const upstream = await fetch(target, {
      headers: {
        'X-Api-Key': env.NEWS_API_KEY,
        'User-Agent': 'news-hub (https://news-hub.pages.dev)',
      },
    });
    const data = await upstream.json();
    return json(data, upstream.status, {
      'Cache-Control': upstream.ok ? `public, max-age=${CACHE_SECONDS}` : 'no-store',
    });
  } catch {
    return json({message: 'Error fetching news'}, 502);
  }
}
