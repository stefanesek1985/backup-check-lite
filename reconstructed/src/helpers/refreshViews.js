/*
 * RECONSTRUCTED from webpack bundle.js (module #117)
 * File: helpers/refreshViews.js  —  names/paths inferred from exports & SQL; verify before use.
 * System: system kolejkowy CenterMed — Stowarzyszenie Medycyna Polska
 */

(e,t)=>{t.refreshViews=function(e,t){try{console.log("refreshing..."),io.emit("refreshViews"),t.status(200).send({message:"Refreshing all portable views"})}catch(e){console.log(e),t.status(500).send({message:"Refreshing views failed",error:e})}}}
