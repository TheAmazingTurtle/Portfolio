import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const personalOwner = "TheAmazingTurtle";
const organizationOwners = [
  "InnovaTxch",
  "IskwertulStudios",
  "Blue-Shell-Studios",
  "GitlogStudios",
  "Adobo-ni-John-Clyde",
];
const outputPath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../src/data/githubRepos.json",
);

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "kent-francis-genilo-portfolio",
  "X-GitHub-Api-Version": "2022-11-28",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

const fetchJson = async (url, attempt = 1) => {
  const response = await fetch(url, { headers });

  if (!response.ok && response.status >= 500 && attempt < 5) {
    await new Promise((resolveDelay) => {
      setTimeout(resolveDelay, 1000 * attempt);
    });

    return fetchJson(url, attempt + 1);
  }

  if (!response.ok) {
    throw new Error(`GitHub request failed for ${url}: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

const fetchPagedRepos = async (baseUrl) => {
  const repos = [];

  for (let page = 1; ; page += 1) {
    const separator = baseUrl.includes("?") ? "&" : "?";
    const batch = await fetchJson(`${baseUrl}${separator}per_page=100&page=${page}`);
    repos.push(...batch);

    if (batch.length < 100) {
      break;
    }
  }

  return repos;
};

const sourceOwners = [personalOwner, ...organizationOwners];

const repos = [];

for (const owner of sourceOwners) {
  try {
    const sourceRepos = await fetchPagedRepos(
      `https://api.github.com/users/${owner}/repos?sort=updated&type=owner`,
    );
    repos.push(...sourceRepos);
  } catch (error) {
    console.warn(`Skipping ${owner}: ${error.message}`);
  }
}

const fetchContributors = async (fullName) => {
  try {
    const contributors = await fetchJson(
      `https://api.github.com/repos/${fullName}/contributors?per_page=6`,
    );

    return contributors
      .filter((contributor) => contributor.login)
      .map((contributor) => ({
        login: contributor.login,
        url: contributor.html_url,
        avatarUrl: contributor.avatar_url,
        contributions: contributor.contributions,
      }));
  } catch (error) {
    console.warn(`Skipping contributors for ${fullName}: ${error.message}`);
    return [];
  }
};

const normalized = repos
  .filter((repo) => repo.visibility === "public")
  .map((repo) => ({
    fullName: repo.full_name,
    name: repo.name,
    owner: repo.owner?.login ?? personalOwner,
    ownerType: repo.owner?.type ?? "User",
    description: repo.description,
    url: repo.html_url,
    homepageUrl: repo.homepage || null,
    primaryLanguage: repo.language,
    stargazerCount: repo.stargazers_count,
    forkCount: repo.forks_count,
    isFork: repo.fork,
    isArchived: repo.archived,
    pushedAt: repo.pushed_at,
    updatedAt: repo.updated_at,
    repositoryTopics: repo.topics ?? [],
  }))
  .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());

for (const repo of normalized) {
  repo.contributors = await fetchContributors(repo.fullName);
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(normalized, null, 2)}\n`);

console.log(
  `Wrote ${normalized.length} public repositories from ${sourceOwners.length} sources to ${outputPath}`,
);
