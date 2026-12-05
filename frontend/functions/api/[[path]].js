// Cloudflare Pages 배포용: /api 요청을 백엔드(BACKEND_URL, ngrok 고정 주소)로 그대로 넘김.
// 브라우저 입장에서는 같은 주소 요청이라 CORS가 필요 없으므로 Origin은 빼고 보냄.
// ngrok 무료 주소의 경고 화면은 ngrok-skip-browser-warning 헤더로 건너뜀
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const proxied = new Request(new URL(url.pathname + url.search, env.BACKEND_URL), request);
  proxied.headers.delete('origin');
  proxied.headers.set('ngrok-skip-browser-warning', 'true');
  return fetch(proxied);
}
