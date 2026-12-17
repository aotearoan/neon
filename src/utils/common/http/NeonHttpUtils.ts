/**
 * Utilities for handling HTTP operations such as URL construction and parameter encoding.
 */
export class NeonHttpUtils {
  /**
   * Constructs a URL with query parameters by appending encoded query parameters to a base URL.
   *
   * @param baseUrl The base URL to which query parameters will be appended.
   * @param params Object containing key-value pairs to be encoded as query parameters.
   * Values can be primitives or arrays of primitives which will be joined by commas.
   * @param allowEmptyValues If true, allows empty strings and null values to be included in the query string.
   *
   * @returns A URL with encoded query parameters appended. If there are no parameters, returns the base URL.
   */
  public static urlWithQueryParams(baseUrl: string, params: object = {}, allowEmptyValues: boolean = false) {
    // Check if baseUrl already contains query parameters
    const urlParts = baseUrl.split('?');
    const url = urlParts[0];
    const existingQuery = urlParts[1];

    // If there's an existing query, parse it and merge with params
    if (existingQuery) {
      // split it into key-value pairs
      const existingParams = existingQuery.split('&').reduce(
        (acc, pair) => {
          // split each pair into key and value
          const [key, value] = pair.split('=');
          if (key && value) {
            // decodeURIComponent to handle any encoded characters
            acc[decodeURIComponent(key)] = decodeURIComponent(value);
          }
          return acc;
        },
        {} as Record<string, string>,
      );

      // Merge existing parameters with new parameters
      params = { ...existingParams, ...params };
      // Reconstruct the base URL without the existing query
      baseUrl = url;
    }

    const queryString = NeonHttpUtils.encodeObjectToHttpQueryParams(params, allowEmptyValues);
    return queryString.length > 0 ? `${baseUrl}?${queryString}` : baseUrl;
  }

  /**
   * Encodes an object of key value pairs to a query string
   * @param params - object of key value pairs where the values must either be primitives or a list of primitives which
   * will be joined by commas
   * @param allowEmptyValues - if true, allows empty strings and null values to be included in the query string
   *
   * @returns An encoded query string without the leading '?'
   */
  public static encodeObjectToHttpQueryParams(params: object = {}, allowEmptyValues: boolean = false) {
    return Object.entries(params)
      .filter(([, value]) => {
        if (value === undefined || (Array.isArray(value) && value.length === 0)) {
          return false;
        }
        if (allowEmptyValues) {
          return true;
        }
        return value !== null && value !== '';
      })
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${encodeURIComponent(key)}=${value.map((v) => encodeURIComponent(v)).join(',')}`;
        }

        return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
      })
      .join('&');
  }
}
