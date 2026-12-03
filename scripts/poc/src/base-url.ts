/** Accepts only a plain http(s) origin and returns it. Anything else is refused. */
export function parseBaseUrl(value: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch (error) {
    throw new Error(`The base URL "${value}" is not a valid URL.`, { cause: error });
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('The base URL must start with http:// or https://.');
  }
  if (url.username !== '' || url.password !== '') {
    throw new Error('The base URL must not contain a user name or password.');
  }
  return url;
}
