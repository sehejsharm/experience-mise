/*
 * Prototype flows, one per portal. Edit here only — no code changes needed.
 *
 * Each flow is its own prototype, shown in order on the page:
 * Author → Manager → Employee. Every screen is a real product screenshot;
 * the Employee flow uses phone screenshots and shows in a phone frame.
 *
 * screen fields:
 *   src       path under /public/screens/
 *   viewport  "desktop" (browser frame) or "mobile" (phone frame)
 *   title     short name, used in the screen picker and step list
 *   caption   one line under the prototype
 *   hotspot   the clickable area, in % of the image: { x, y, w, h }
 *   action    what the hotspot is, e.g. "Approve for my team"
 */
window.MISE_CONTACT_HREF = "mailto:hello@misehotel.com";

window.MISE_FLOWS = [
  {
    id: "author",
    portal: "Author",
    title: "Write the standard once",
    summary: "The author writes the standard the way the hotel already works: who it’s for, how long it should take, and every step in plain words. Then one exact version is published.",
    screens: [
      { src: "screens/steps/author-01.jpg", viewport: "desktop",
        title: "Start a new SOP",
        caption: "Every SOP the hotel runs, drafts and published, in one library.",
        hotspot: { x: 82.8, y: 26.8, w: 13.5, h: 6.5 }, action: "Create SOP" },
      { src: "screens/steps/author-02.jpg", viewport: "desktop",
        title: "Set the essentials",
        caption: "Name it, give it a code, say who it’s for and how long it should take.",
        hotspot: { x: 34.8, y: 61.3, w: 19.7, h: 7.6 }, action: "Fill in the essentials" },
      { src: "screens/steps/author-03.jpg", viewport: "desktop",
        title: "Write the steps",
        caption: "Plain words. What to do, when to stop, what a good finish looks like.",
        hotspot: { x: 36.3, y: 26.7, w: 57.2, h: 15.8 }, action: "Write the step" },
      { src: "screens/steps/author-04.jpg", viewport: "desktop",
        title: "Save the draft",
        caption: "Saved as a draft. Nothing reaches the floor until it’s published.",
        hotspot: { x: 84.2, y: 88.3, w: 10.7, h: 6.5 }, action: "Publish" },
      { src: "screens/steps/author-05.jpg", viewport: "desktop",
        title: "Confirm the publish",
        caption: "One last look: which SOP, who it reaches, and what’s new.",
        hotspot: { x: 38.5, y: 66.3, w: 19.3, h: 6.5 }, action: "Publish this version" },
      { src: "screens/steps/author-06.jpg", viewport: "desktop",
        title: "Published",
        caption: "Published. Every manager now reviews this exact version before assigning it.",
        hotspot: { x: 72.9, y: 78.6, w: 22, h: 6.3 }, action: "Read the published SOP" }
    ]
  },
  {
    id: "manager",
    portal: "Manager",
    title: "Review it, then send it to the floor",
    summary: "The manager reads the new standard, marks it reviewed for their team, and gives a room to one named person with a start and a finish time.",
    screens: [
      { src: "screens/steps/manager-01.jpg", viewport: "desktop",
        title: "See what’s waiting",
        caption: "New SOPs wait here, marked To review, until the manager has read them.",
        hotspot: { x: 35.1, y: 58.7, w: 59.2, h: 8.1 }, action: "Open the new SOP" },
      { src: "screens/steps/manager-02.jpg", viewport: "desktop",
        title: "Review the standard",
        caption: "Read every step and see exactly what employees will see on their phone.",
        hotspot: { x: 4.1, y: 90, w: 54.6, h: 6.3 }, action: "Mark as reviewed" },
      { src: "screens/steps/manager-03.jpg", viewport: "desktop",
        title: "Reviewed for the team",
        caption: "Reviewed. Nobody works from a version their manager hasn’t read.",
        hotspot: { x: 4.1, y: 90, w: 54.6, h: 6.3 }, action: "Assign this SOP" },
      { src: "screens/steps/manager-04.jpg", viewport: "desktop",
        title: "Assign the next room",
        caption: "Pick the shift and the reviewed SOP. One owner per room.",
        hotspot: { x: 34.8, y: 78.7, w: 60, h: 13.5 }, action: "Use this SOP" },
      { src: "screens/steps/manager-05.jpg", viewport: "desktop",
        title: "Choose the staff member",
        caption: "Only staff rostered for this shift and job, with their check-in status.",
        hotspot: { x: 17.5, y: 44.3, w: 32, h: 17.6 }, action: "Choose Joseph" },
      { src: "screens/steps/manager-06.jpg", viewport: "desktop",
        title: "Set the room and time slot",
        caption: "The person, the room, and a finish time taken from the SOP’s own target.",
        hotspot: { x: 34.7, y: 93.8, w: 24.9, h: 6.2 }, action: "Assign Room 104 to Joseph" },
      { src: "screens/steps/manager-07.jpg", viewport: "desktop",
        title: "Room assigned",
        caption: "Assigned. Joseph’s next slot is ready for another room.",
        hotspot: { x: 34.7, y: 43.1, w: 60.1, h: 5.3 }, action: "the confirmation" }
    ]
  },
  {
    id: "employee",
    portal: "Employee",
    title: "Do the work, step by step",
    summary: "The room lands on the employee’s phone with its time slot. They check in, start it, tick each step as it’s done, and send it to the manager for a check.",
    screens: [
      { src: "screens/steps/employee-01.jpg", viewport: "mobile",
        title: "Check in",
        caption: "The shift, the next room and its time target, right on the phone.",
        hotspot: { x: 61.8, y: 24, w: 34.2, h: 7 }, action: "Check in" },
      { src: "screens/steps/employee-02.jpg", viewport: "mobile",
        title: "Checked in",
        caption: "Checked in. The next room is at the top.",
        hotspot: { x: 10.2, y: 71.1, w: 79.6, h: 8.1 }, action: "Open room" },
      { src: "screens/steps/employee-03.jpg", viewport: "mobile",
        title: "Open the room",
        caption: "The exact steps the author wrote, in the same order.",
        hotspot: { x: 4, y: 34, w: 92, h: 7.9 }, action: "Start room task" },
      { src: "screens/steps/employee-04.jpg", viewport: "mobile",
        title: "Task started",
        caption: "The clock is running and the room is in progress.",
        hotspot: { x: 1.7, y: 76.2, w: 94.5, h: 5.1 }, action: "Tick the first step" },
      { src: "screens/steps/employee-05.jpg", viewport: "mobile",
        title: "Work the steps",
        caption: "Tick each step as it’s done. Progress saves on the phone, even offline.",
        hotspot: { x: 3, y: 14, w: 94, h: 54 }, action: "Tick each step" },
      { src: "screens/steps/employee-06.jpg", viewport: "mobile",
        title: "All steps done",
        caption: "Every step ticked. Save the final check and it goes to the manager.",
        hotspot: { x: 4, y: 73.6, w: 92, h: 7.9 }, action: "Save the final room check" },
      { src: "screens/steps/employee-07.jpg", viewport: "mobile",
        title: "With the manager",
        caption: "Sent for an independent check. The work is on record.",
        hotspot: { x: 4, y: 71.7, w: 92, h: 7.6 }, action: "the confirmation" }
    ]
  }
];
