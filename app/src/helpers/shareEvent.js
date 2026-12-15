export const handleShare = async (path) => {
  // Full URL, so a copied link works when pasted anywhere.
  const url = new URL(path, window.location.origin).href;
  // const firstSegment = window.location.pathname.split("/")[1] || "";

  // const url = `/${firstSegment}#${slug}`;

  if (navigator.share) {
    try {
      // No `text`: some share targets (e.g. copy on iOS) glue it onto the URL, which broke the anchor.
      await navigator.share({
        title: document.title,
        url,
      });
      console.log("Shared successfully!");
    } catch (err) {
      console.warn("Share canceled or failed:", err);
    }
  } else if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy link:", err);
      alert("Unable to share or copy link.");
    }
  } else {
    // fallback prompt
    prompt("Copy this link:", url);
  }
};
