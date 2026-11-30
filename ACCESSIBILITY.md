# Accessibility audit notes

## Implemented
- `lang="en"` on the document and language metadata on Bengali/Hindi content.
- Skip link and `main` landmark.
- Visible form label and linked help/error description.
- Error uses `role="alert"` and invalid state is exposed through `aria-invalid`.
- Tablist / tab / tabpanel roles, selected state, roving tabindex and arrow-key support.
- Polite live region for application and audit status.
- Focus-visible outline, reduced-motion preference, responsive reflow and print styles.
- Text and interactive controls use a dark-on-light palette; verify rendered combinations with a contrast analyzer.

## Audit status
No Lighthouse run is claimed by this source package. Run Lighthouse against the locally served app and address any findings. Perform manual keyboard, screen-reader, zoom, contrast and mobile tests before production deployment.

## WCAG 2.2 AA review targets
- 1.1.1 Non-text Content
- 1.3.1 Info and Relationships
- 1.4.3 Contrast (Minimum)
- 1.4.10 Reflow
- 2.1.1 Keyboard
- 2.4.1 Bypass Blocks
- 2.4.7 Focus Visible
- 2.4.11 Focus Not Obscured (Minimum)
- 3.3.1 Error Identification
- 3.3.2 Labels or Instructions
- 4.1.2 Name, Role, Value
- 4.1.3 Status Messages
