# TaskFlow — Bug Report

## About the App

TaskFlow is a task manager built with Next.js and React. It lets you:

- Add and delete tasks
- Mark tasks as complete with a checkbox
- Edit a task title by clicking on it
- Filter tasks by priority (High / Medium / Low)
- Search tasks by name
- See a completed task count badge
- View task analytics on the `/stats` page

The app loads with a few sample tasks already in the list. There is a nav bar at the top to switch between the main view and the stats page.

---

## Your Job

These are open tickets from your team:
1. Reproduce the symptom in the browser
2. Find the root cause in the code
3. Fix it

Work through them in order.

---

1. The "No tasks yet" message shows even when there are tasks in the list
2. Typing a task name and clicking "Add" — nothing appears in the list
3. Clicking the "Clear All" button adds a task instead of clearing the list
4. After adding a task, the input field still shows the text you just typed
5. Clicking the checkbox next to a task to tick it off also opens the inline text editor — you have to press Escape or click away every time
6. Clicking the checkbox next to a task doesn't mark it as complete — the task disappears instead
7. Completed tasks don't show a strikethrough — they look the same as incomplete ones
8. The stats badge always shows the same completed count, even after checking tasks off
9. Clicking on a task title to edit it — the text input won't let you type anything
10. After clicking a task title to start editing it, deleting a different task causes the edit input to appear on the wrong task
11. Clicking the High / Medium / Low priority filter buttons doesn't change what's shown
12. Clicking the "Tasks" or "Stats" links in the nav bar causes the entire page to reload instead of navigating smoothly
13. Visiting the /stats page crashes the app with a React error
