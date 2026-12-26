export default async (request: Request, context: any) => {
  const auth = request.headers.get("authorization") || "";
  const expected = "Basic " + btoa("walsh:Aa123456.#");
  if (auth !== expected) {
    return new Response("Authentication required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="JoyFlix"' } });
  }
  return context.next();
};
export const config = { path: "/*" };
