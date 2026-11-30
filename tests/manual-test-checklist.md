# Manual accessibility test checklist

- [ ] Skip to main content link is first in keyboard order and works.
- [ ] Every control is reachable with Tab and Shift+Tab.
- [ ] Focus indicator is clearly visible.
- [ ] Language tabs support Left/Right, Home and End.
- [ ] Only the selected tab has `tabindex="0"`.
- [ ] Tab panels are correctly hidden/shown.
- [ ] Empty form submission announces an error and focuses the field.
- [ ] Clearing the form restores the initial state and focus.
- [ ] Screen reader announces status messages.
- [ ] Text remains usable at 200% and 400% zoom.
- [ ] Layout reflows at 320 CSS px without horizontal scrolling.
- [ ] Contrast is verified for every text/control/state combination.
- [ ] Lighthouse accessibility audit has been run and findings resolved.
- [ ] Test with NVDA + Firefox/Chrome and a mobile screen reader.
