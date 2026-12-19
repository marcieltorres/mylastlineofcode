const GITHUB_LOGIN = /^[a-z\d](?:[a-z\d_]|-(?=[a-z\d_])){0,38}$/i;

/** GitHub login shape: up to 39 alphanumerics or single inner hyphens (underscores for managed users). */
export function isGitHubLogin(value: string) {
  return GITHUB_LOGIN.test(value);
}
