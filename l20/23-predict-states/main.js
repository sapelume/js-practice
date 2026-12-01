const USER = "rina";
const status = document.querySelector("#repo-status");
const list = document.querySelector("#repo-list");

async function loadRepos() {
  status.textContent = "GitHub থেকে আনছি…";
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const repos = await res.json();
    if (repos.length === 0) {
      status.textContent = "এখনো কোনো public repo নেই";
      return;
    }
    list.replaceChildren(
      ...repos.map((repo) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = repo.html_url;
        a.textContent = repo.name;
        const p = document.createElement("p");
        p.textContent = repo.description ?? "বিবরণ নেই";
        li.append(a, p);
        return li;
      }),
    );
    status.textContent = `${repos.length}টা repo`;
  } catch (error) {
    status.textContent = `আনা গেল না (${error.message})`;
  }
}

loadRepos();
