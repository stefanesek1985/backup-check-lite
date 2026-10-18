/*
 * RECONSTRUCTED from webpack bundle.js (module #5586)
 * File: jobs/scheduledJobs.js  —  names/paths inferred from exports & SQL; verify before use.
 * System: system kolejkowy CenterMed — Stowarzyszenie Medycyna Polska
 */

(e,t,n)=>{var r=n(3474).getClient,o=n(9410);t.resetTicketSequence=function(){var e=r();o.scheduleJob("0 0 * * *",(function(){e.query("DELETE FROM bilety WHERE data_wywolania IS NULL").then((function(){console.dir("Removing old tickets: "+new Date),io.emit("reloadCalledTickets"),io.emit("reloadNewestTickets")})).catch((function(e){throw e})),e.query("ALTER SEQUENCE bilety_numer_seq RESTART WITH 1").then((function(){console.dir("Restarting tickets sequence: "+new Date)})).catch((function(e){throw e}))}))},t.sendWeeklySchedule=function(){o.scheduleJob("7 0 * * *",(function(){console.dir("Reload daily schedule: "+new Date),io.emit("reloadWeeklySchedule")}))}}
