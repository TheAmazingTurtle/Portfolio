export interface Project {
  fullName: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  role: string;
  liveUrl?: string;
  featured: boolean;
}

export interface RepoMeta {
  fullName: string;
  name: string;
  owner: string;
  ownerType: "User" | "Organization";
  description: string | null;
  url: string;
  homepageUrl: string | null;
  primaryLanguage: string | null;
  stargazerCount: number;
  forkCount: number;
  isFork: boolean;
  isArchived: boolean;
  pushedAt: string;
  updatedAt: string;
  repositoryTopics: string[];
  contributors: RepoContributor[];
}

export interface RepoContributor {
  login: string;
  url: string;
  avatarUrl: string;
  contributions: number;
}
