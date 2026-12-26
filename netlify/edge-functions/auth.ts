export default async (request: Request, context: any) => {
  const auth = request.headers.get("authorization") || "";
  const password = Netlify.env.get("PASSWORD") || "";
  const expected = "Basic " + btoa("walsh:" + password);
  if (!password || auth !== expected) {
    return new Response("Authentication required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="JoyFlix"' } });
  }
  return context.next();
};
export const config = { path: "/*" };
