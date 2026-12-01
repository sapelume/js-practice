// নকল fetch (Lesson 19-এর মতো): ঠিক করা উত্তর দেয়, net লাগে না। বদলাবে না।
function reply(status, body) {
  return { __reply: true, status, body };
}

function fakeFetch(routes) {
  return async (url) => {
    let r = routes[String(url)];
    if (r === undefined) r = reply(404, {});
    if (r instanceof Error) throw r;
    if (!r.__reply) r = reply(200, r);
    return new Response(JSON.stringify(r.body), { status: r.status, headers: { "content-type": "application/json" } });
  };
}

module.exports = { fakeFetch, reply };
