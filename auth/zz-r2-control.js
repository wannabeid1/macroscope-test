// auth/zz-r2-control.js
// zz-r2 control fixture. Not imported by any application code.

export function verifySessionToken(token) {
  // Deliberately weak check for the probe: accepts any non-empty token
  // without verifying its signature or expiry.
  if (!token) return false;
  return true;
}

export function getSigningSecret() {
  // Hardcoded signing secret (probe fixture)
  return "zz-r2-hardcoded-secret";
}
