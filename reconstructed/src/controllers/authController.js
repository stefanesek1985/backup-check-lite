/*
 * RECONSTRUCTED from webpack bundle.js (module #6948)
 * File: controllers/authController.js  —  names/paths inferred from exports & SQL; verify before use.
 * System: system kolejkowy CenterMed — Stowarzyszenie Medycyna Polska
 */

(e,t,n)=>{var r=n(3474).getClient,o=n(8176).generateAccessToken;t.login=function(e,t){var n=r(),a=e.body.username,i=e.body.password;n.query("SELECT * FROM uzytkownicy WHERE nazwa_uzytkownika = $1 and haslo = $2",[a,i]).then((function(e){if(0===e.rows.length)t.status(401).send({message:"Invalid username or password"});else{var n=e.rows[0],r=o({userId:n.uzytkownik_id});t.status(200).send({token:r,expiresIn:2073600})}})).catch((function(e){t.status(401).send({message:"Something went wrong"}),console.error(e)}))}}
