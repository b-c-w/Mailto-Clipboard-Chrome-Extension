// This script is injected into every webpage by the extension.
// It listens for clicks anywhere on the page and checks if the
// clicked element was a mailto: link. If it was, it prevents
// the default behavior (opening an email client) and instead
// copies the email address to the clipboard.

document.addEventListener("click", function(event) {

    // Check if the clicked element was a mailto: link.
    // closest() also catches clicks on elements inside the link,
    // e.g. if the link contains an image or styled text
    const link = event.target.closest("a[href^='mailto:']");

    if (link) {
        // Prevent the default behavior (opening an email client)
        event.preventDefault();

        // Strip the "mailto:" prefix to get just the email address
        const email = link.href.replace("mailto:", "");

        // Copy the email address to the clipboard
        navigator.clipboard.writeText(email);
    }
});