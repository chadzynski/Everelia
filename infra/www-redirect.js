// CloudFront Function: www.everelia.com -> everelia.com (301)
// Attached as viewer-request on distribution E3TPGPSJ6ZAOF5.
// ES5 only (CloudFront Functions runtime). Preserves path + querystring.
// Apex and any other host pass through untouched.
// Rollback: remove the FunctionAssociation from the distribution (instant).
function handler(event) {
  var request = event.request;
  var hostHeader = request.headers.host;
  var host = hostHeader ? hostHeader.value.toLowerCase() : '';
  if (host === 'www.everelia.com') {
    var location = 'https://everelia.com' + request.uri;
    // rawQueryString() returns the original query string byte-for-byte (no leading
    // '?'), '' for a bare '?', or undefined when there is none — exact fidelity for
    // UTM/tracking params, no re-encoding. Guard: if the method is ever absent,
    // degrade to a clean redirect rather than failing the request.
    var raw = (request.rawQueryString) ? request.rawQueryString() : undefined;
    if (raw) {
      location = location + '?' + raw;
    }
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: location }
      }
    };
  }
  return request;
}
