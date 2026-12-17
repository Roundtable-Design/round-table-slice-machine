import config from "../site.config";

export const site = config;

/** Absolute URL on the configured domain. */
export function absoluteUrl(path = "/"): string {
  return `${site.url}${path}`;
}
