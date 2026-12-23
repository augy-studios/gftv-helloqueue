// What is liquid glass here: the top bar, the toasts and the dialogs. The cards
// are content, so they stay plain. glass-page.js draws it.

import { startGlass } from '/glass-page.js';

startGlass({
    lens: ['.topbar', '.toast', '.modal'],
});
