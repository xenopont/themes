// Manifest V3: inject reader.css into every message as it is displayed.
const SCRIPT_ID = "reader-page";

async function register() {
  // Registering an existing id fails, so drop the old registration first.
  try {
    await messenger.scripting.messageDisplay.unregisterScripts({ ids: [SCRIPT_ID] });
  } catch (e) {
    // Nothing registered yet.
  }
  await messenger.scripting.messageDisplay.registerScripts([
    { id: SCRIPT_ID, css: ["reader.css"], runAt: "document_start" },
  ]);
}

// Registered CSS only reaches messages opened from now on.
// After install or Reload, also style the messages that are already open.
async function styleOpenMessages() {
  const tabs = await messenger.tabs.query({});
  for (const tab of tabs) {
    try {
      await messenger.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ["reader.css"],
      });
    } catch (e) {
      // Tab without a displayed message: nothing to style.
    }
  }
}

register();
messenger.runtime.onInstalled.addListener(styleOpenMessages);
