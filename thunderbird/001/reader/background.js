// Inject reader.css into every message as it is displayed.
// document_start avoids a flash of the sender's background.
messenger.messageDisplayScripts.register({
  css: [{ file: "reader.css" }],
  runAt: "document_start",
});

// Registered CSS only reaches messages opened from now on.
// Also apply it to messages already open, so a Reload shows the change at once.
(async () => {
  const tabs = await messenger.tabs.query({});
  for (const tab of tabs) {
    try {
      await messenger.tabs.insertCSS(tab.id, { file: "reader.css" });
    } catch (e) {
      // Tab without a displayed message: nothing to style.
    }
  }
})();
