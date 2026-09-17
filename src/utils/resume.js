/**
 * Opens resume.pdf with a dynamic timestamp parameter to bypass browser and CDN cache.
 * @param {Event} [e] - Click event object
 */
export function openLatestResume(e) {
  if (e && typeof e.preventDefault === 'function') {
    e.preventDefault();
  }
  
  // Dynamic cache-busting timestamp query parameter
  const timestamp = Date.now();
  const resumeUrl = `assets/resume.pdf?v=${timestamp}`;
  
  const resumeWindow = window.open(resumeUrl, 'JanaGokulResumeTab');
  if (resumeWindow) {
    resumeWindow.focus();
  }
}
