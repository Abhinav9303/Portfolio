import { useEffect, useState } from 'react';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

interface GitHubState {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: boolean;
}

const CACHE_KEY = 'abhinav_gh_cache_v1';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

export function useGitHubData(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>({
    profile: null,
    repos: [],
    loading: true,
    error: false,
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            timestamp: number;
            profile: GitHubProfile;
            repos: GitHubRepo[];
          };
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (!cancelled) {
              setState({
                profile: cached.profile,
                repos: cached.repos,
                loading: false,
                error: false,
              });
            }
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed');
        }

        const profileData = (await userRes.json()) as GitHubProfile;
        const reposData = (await reposRes.json()) as GitHubRepo[];
        const cleanRepos = reposData.filter((r) => !r.fork).slice(0, 4);

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              profile: profileData,
              repos: cleanRepos,
            })
          );
        } catch {
          // Ignore storage quota errors
        }

        if (!cancelled) {
          setState({
            profile: profileData,
            repos: cleanRepos,
            loading: false,
            error: false,
          });
        }
      } catch {
        if (!cancelled) {
          setState({
            profile: null,
            repos: [],
            loading: false,
            error: true,
          });
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
