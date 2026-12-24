---
title: The prayer sheet’s header controls
summary: DR | WEB, a | A, and how the header wraps on narrow phones.
---
@@ ^
The header's two halves: the title on the left, the controls and × on the right.

@@ ".bible-btn {"
**DR | WEB**: a pill with two halves; the pressed one (`aria-pressed='true'`) is filled morning blue.

@@ "@media (max-width: 560px) {"
**Narrow phones**: the header wraps. The title takes its own line (with room on the right for ×, which is pinned to the top right), and the controls go on the line below. Under 380 px the buttons slim down; the title shrinks at 560, 400 and 350 px. The `.lang-btn` rules are for an English | Latin switch this app doesn't have.

@@ ".fs-ctl {"
**a | A**: two round buttons with a small and a large letter, faded when disabled at either end.
