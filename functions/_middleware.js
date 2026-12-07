// Sjednocení domény: dumponozek.cz → www.dumponozek.cz (301), ať nevznikají duplicity
export const onRequest = async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname === "dumponozek.cz") {
    url.hostname = "www.dumponozek.cz";
    return Response.redirect(url.toString(), 301);
  }
  return next();
};
