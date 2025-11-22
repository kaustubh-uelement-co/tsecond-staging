const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"];

const sanitizeBase = (value = "") =>
  typeof value === "string" ? value.replace(/\/+$/, "") : "";

const getBackendBase = () =>
  sanitizeBase(
    process.env.BACKEND_API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL,
  );

const forwardHeaders = (incomingHeaders) => {
  const headers = new Headers(incomingHeaders);
  headers.delete("host");
  headers.delete("content-length");
  return headers;
};

const proxy = async (req, { params }) => {
  const backendBase = getBackendBase();

  if (!backendBase) {
    return Response.json(
      { error: "Backend API base URL is not configured" },
      { status: 500 },
    );
  }

  const path = Array.isArray(params?.path) ? params.path.join("/") : "";
  const search = req.nextUrl?.search || "";
  const targetUrl = `${backendBase}/api/${path}${search}`;

  const init = {
    method: req.method,
    headers: forwardHeaders(req.headers),
    cache: "no-store",
  };

  if (!["GET", "HEAD"].includes(req.method)) {
    init.body = await req.arrayBuffer();
  }

  let upstream;
  try {
    upstream = await fetch(targetUrl, init);
  } catch (error) {
    console.error("API proxy error:", error);
    return Response.json({ error: "Upstream request failed" }, { status: 502 });
  }

  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("content-encoding");
  responseHeaders.delete("transfer-encoding");

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
};

const handlers = METHODS.reduce((acc, method) => {
  acc[method] = (req, ctx) => proxy(req, ctx);
  return acc;
}, {});

export const GET = handlers.GET;
export const POST = handlers.POST;
export const PUT = handlers.PUT;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
export const OPTIONS = handlers.OPTIONS;
