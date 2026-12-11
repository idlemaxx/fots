export const REPO = "https://github.com/idlemaxx/idm";
export const BRANCH = "main";
export const CLONE = `${REPO}.git`;
export const PORTS = "core/idm/ports/machines";
export const FIRST_READS = ["README.md", "SETUP.md", "WHY.md", "core/idm/ports/README.md"];

export const treeLink = (path: string) => `${REPO}/tree/${BRANCH}/${path.replace(/\/$/, "")}`;
export const fileLink = (path: string) => `${REPO}/blob/${BRANCH}/${path}`;
export const repoLink = (path: string) => (path.endsWith("/") || !/\.[a-z0-9]+$/i.test(path) ? treeLink(path) : fileLink(path));
