/*
 * RECONSTRUCTED from webpack bundle.js (module #3994)
 * File: middleware/authenticate.js  —  names/paths inferred from exports & SQL; verify before use.
 * System: system kolejkowy CenterMed — Stowarzyszenie Medycyna Polska
 */

(e,t,n)=>{var r=n(829);t.authenticate=function(e,t,n){var o=e.headers.authorization,a=o&&o.split(" ")[1];if(null===a)return t.sendStatus(401);r.verify(a,process.env.TOKEN_SECRET,(function(r,o){if(r)return t.sendStatus(403);e.payload=o,n()}))}}
