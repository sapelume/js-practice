// কেন: user আর তার post একে অপরের উপর নির্ভর করে না, তাই একসাথে আনা (Promise.all)
const API = "https://jsonplaceholder.typicode.com";

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

async function report(userId) {
  let user;
  let posts;
  try {
    [user, posts] = await Promise.all([getJson(`${API}/users/${userId}`), getJson(`${API}/posts?userId=${userId}`)]);
  } catch {
    throw new Error(`user ${userId} পাওয়া যায়নি`);
  }
  const lines = [`${user.name} (${user.email})`, `${posts.length}টা post`];
  for (const p of posts.slice(0, 3)) lines.push(`- ${p.title}`);
  if (posts.length > 3) lines.push(`… আরও ${posts.length - 3}টা`);
  return lines;
}

// node report.js 1  (আসল internet থেকে)
if (require.main === module) {
  report(Number(process.argv[2]))
    .then((lines) => lines.forEach((l) => console.log(l)))
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = { report };
