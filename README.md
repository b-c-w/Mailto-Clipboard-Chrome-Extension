# Mailto-Clipboard-Chrome-Extension
A lightweight Brave/Chrome extension that intercepts mailto: links and silently copies the email address to your clipboard instead of opening an email client. No popups, no dialogs, just click and copy.

Mailto Clipboard - Browser Extension
=====================================

PURPOSE:
  Intercepts mailto: links in Chrome and copies the email
  address to the clipboard instead of opening an email client.

FILES:
  manifest.json  - Tells Brave about the extension and how to load it
  content.js     - The script that intercepts mailto: links

INSTALLATION (for Brave web browser):
  1. Open Brave and navigate to: brave://extensions
  2. Enable "Developer mode" using the toggle in the top right corner
  3. Click "Load unpacked"
  4. Navigate to and select the folder containing both files listed above:
  5. The extension should now appear in your extensions list
  6. Restart the browser

USAGE:
  Simply click any mailto: link on any webpage. The email address
  will be silently copied to your clipboard with no dialogs or
  popups. Paste it anywhere with Ctrl+V.

LIMITATIONS:
  - Only works for standard <a href="mailto:"> links. If an email
    address is triggered by a button or JavaScript rather than a
    plain link, this extension will not intercept it.
  - Does not capture extra mailto: parameters like subject or body,
    only the email address itself.

TO UNINSTALL:
  1. Open Brave and navigate to: brave://extensions
  2. Find "Mailto Clipboard" and click "Remove"

TO UPDATE:
  If you make changes to the extension files, go to brave://extensions
  and click the refresh icon on the extension card to reload it.

Made with Claude 4.6, directed by Brian Welch 3/25/26
