/*
 * RECONSTRUCTED from webpack bundle.js (module #3474)
 * File: db/pool.js  —  names/paths inferred from exports & SQL; verify before use.
 * System: system kolejkowy CenterMed — Stowarzyszenie Medycyna Polska
 */

(e,t,n)=>{var r,o=n(2449).Client;t.pgConnect=function(){(r=new o({user:process.env.PG_USER,host:process.env.PG_HOST,database:process.env.PG_NAME,password:process.env.PG_PASSWORD,port:process.env.PG_PORT})).on("error",(function(){console.log("Disconnect from postgres"),r.end()})),r.connect((function(e){e?console.error(e):console.log("Connected to PostgresDB")}))},t.pgDisconnect=function(){r.end()},t.getClient=function(){return r}}
