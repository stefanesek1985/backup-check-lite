# Rekonstrukcja — mapa modułów webpacka → pliki źródłowe

| moduł | plik (wywnioskowany) | eksporty |
|---|---|---|
| #30 | `src/controllers/labelController.js` | getLabels, getLabelById, getLabelByCenterId, getLabelByShortcut, createLabel, editLabel, deleteLabel |
| #117 | `src/helpers/refreshViews.js` | refreshViews |
| #787 | `src/controllers/displayController.js` | getDisplays, getDisplayById, getDisplayByOffice, createDisplay, editDisplay, deleteDisplay, sendTicketToDisplay, sendClearToDisplay |
| #2072 | `src/controllers/fileController.js` | getFileById, createFile, editFile, deleteFile |
| #2314 | `src/controllers/advertisingController.js` | isGeneratorFunction, mark, awrap, async, keys, getAdvertising, getActiveAdvertising, getAdvertisingByCenterShortcut, createAdvertising, updateAdvertising, deleteAdvertising |
| #3370 | `src/controllers/articleController.js` | getArticles, getArticleById, createArticle, editArticle, deleteArticle |
| #3474 | `src/db/pool.js` | pgConnect, pgDisconnect, getClient |
| #3856 | `src/controllers/statisticsController.js` | getTicketData, getTicketDataForCurrentYear, getTicketClassData |
| #3857 | `src/controllers/announcementController.js` | getAnnouncements, getAnnouncementById, getAnnouncementByCenterId, createAnnouncement, editAnnouncement, deleteAnnouncement |
| #3994 | `src/middleware/authenticate.js` | authenticate |
| #4039 | `src/controllers/centerController.js` | getCenters, getCenterById, getCenterByShortcut, createCenter, editCenter, deleteCenter |
| #4239 | `src/controllers/scheduleController.js` | getSchedules, getScheduleByOffice, getWeeklyScheduleByCenter, getDailyScheduleByCenter, getDailyScheduleByCenterAndOffices, createSchedule, editSchedule, deleteSchedule |
| #4692 | `src/controllers/ticketClassController.js` | getTicketClasses, getTicketClassesByCenterShortcut, createTicketClass, editTicketClass, editTicketClassLimit, deleteTicketClass, getUnpinnedTicketClassesByDeskId, getPinnedTicketClassesByDeskId |
| #5067 | `src/controllers/deskController.js` | getDesks, getDeskById, createDesk, editDesk, deleteDesk |
| #5586 | `src/jobs/scheduledJobs.js` | resetTicketSequence, sendWeeklySchedule |
| #6498 | `src/controllers/ticketCategoryController.js` | isGeneratorFunction, mark, awrap, async, keys, getTicketCategories, getTicketCategoryById, createTicketCategory, editTicketCategory, deleteTicketCategory |
| #6948 | `src/controllers/authController.js` | login |
| #7353 | `src/controllers/doctorController.js` | getDoctors, getDoctorById, createDoctor, editDoctor, deleteDoctor |
| #7954 | `src/controllers/officeController.js` | getOffices, getOfficeById, createOffice, editOffice, deleteOffice |
| #8176 | `src/helpers/token.js` | generateAccessToken |
| #8278 | `src/controllers/clinicController.js` | getClinics, getClinicById, createClinic, editClinic, deleteClinic |
| #8434 | `src/controllers/infoScreenController.js` | getInfoScreens, getInfoScreenById, createInfoScreen, editInfoScreen, deleteInfoScreen |
| #9155 | `src/helpers/fileUpload.js` | isGeneratorFunction, mark, awrap, async, keys, uploadFile, removeFile |
| #9723 | `src/controllers/deskTicketController.js` | getDeskById, getFirstTicketByClass, getFirstTicket, getCalledTicket, serviceTicket, callTicket, recallTicket, deleteTicket, break |
| #9734 | `src/controllers/ticketController.js` | getLiveTickets, getNewestTicketsByCenter, getCalledTicketsByCenter, getNewestTicketsByCenterAndDesk, createTicket, checkTicketClassLimit, deleteTicket, getCalledTicketByDesk, callTicket, serviceTicket, setAbsentTicket, recallTicket, breakTicket, countDailyTicketsByClass |
| #9903 | `src/controllers/automatController.js` | isGeneratorFunction, mark, awrap, async, keys, getAutomats, getAutomatById, createAutomat, editAutomat, deleteAutomat |
