# TaskFlow — Bug Report

These are open tickets from your team. Your job:
1. Reproduce the symptom in the browser
2. Find the root cause in the code
3. Fix it

Work through the levels in order. Each level is harder than the last.

---

## Level 1 — UI Issues

1. The "No tasks yet" message shows even when there are tasks in the list
2. After deleting a task, the wrong task disappears or the list reorders unexpectedly
3. Clicking the "Clear All" button adds a task instead of clearing the list
4. Completed tasks don't show a strikethrough — they look the same as incomplete ones

## Level 2 — Feature Bugs

5. Typing a task name and clicking "Add" — nothing appears in the list
6. Clicking the checkbox next to a task doesn't mark it as complete
7. After adding a task, the input field still shows the text you just typed
8. The stats badge always shows the same completed count, even after checking tasks off

## Level 3 — Harder Bugs

9. Clicking on a task title to edit it — the text input won't let you type anything
10. Clicking the High / Medium / Low priority filter buttons doesn't change what's shown
11. Visiting the /stats page crashes the app with a React error
12. Clicking the checkbox to tick off a task also opens the inline text editor — you have to press Escape or click away every time
