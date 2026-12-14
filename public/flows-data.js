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
    "id": "author",
    "portal": "HOD",
    "title": "Write the standard once",
    "summary": "The head of department writes an ATM (Assigned Task Module), saves it as a draft and publishes it.",
    "screens": [
      {
        "src": "screens/steps/author-01.jpg",
        "viewport": "desktop",
        "title": "My ATMs",
        "caption": "Every draft and published ATM, with a live preview of what line staff will see.",
        "hotspot": {
          "x": 60,
          "y": 13,
          "w": 10,
          "h": 6
        },
        "action": "Create ATM"
      },
      {
        "src": "screens/steps/author-02.jpg",
        "viewport": "desktop",
        "title": "ATM essentials",
        "caption": "Title, code, who it is for, language and the time target.",
        "hotspot": {
          "x": 59,
          "y": 92,
          "w": 10,
          "h": 6
        },
        "action": "Save draft"
      },
      {
        "src": "screens/steps/author-03.jpg",
        "viewport": "desktop",
        "title": "Write the steps",
        "caption": "Plain words: what to do, guest-care detail, a check or a photo. The preview updates as you type.",
        "hotspot": {
          "x": 26,
          "y": 75,
          "w": 42,
          "h": 6
        },
        "action": "Add a step"
      },
      {
        "src": "screens/steps/author-04.jpg",
        "viewport": "desktop",
        "title": "Save the draft",
        "caption": "Every step filled in, then save. Nothing reaches line staff until it is published.",
        "hotspot": {
          "x": 59,
          "y": 85,
          "w": 10,
          "h": 6
        },
        "action": "Save draft"
      },
      {
        "src": "screens/steps/author-05.jpg",
        "viewport": "desktop",
        "title": "Published",
        "caption": "The ATM is live as version 1.0. Work already assigned keeps the version it started on.",
        "hotspot": {
          "x": 60.5,
          "y": 41,
          "w": 8,
          "h": 4
        },
        "action": "Current version"
      }
    ]
  },
  {
    "id": "manager",
    "portal": "Team leader",
    "title": "Review it, then send it to the floor",
    "summary": "The team leader reads the published ATM, marks it reviewed and assigns a room against that exact version.",
    "screens": [
      {
        "src": "screens/steps/manager-01.jpg",
        "viewport": "desktop",
        "title": "Line staff ATMs",
        "caption": "Published ATMs waiting for the team leader's review.",
        "hotspot": {
          "x": 26,
          "y": 48,
          "w": 70,
          "h": 7
        },
        "action": "Open Turndown service"
      },
      {
        "src": "screens/steps/manager-02.jpg",
        "viewport": "desktop",
        "title": "Review the ATM",
        "caption": "Every step as line staff will see it. Comments are optional.",
        "hotspot": {
          "x": 12.5,
          "y": 91,
          "w": 48,
          "h": 5.5
        },
        "action": "Mark as reviewed"
      },
      {
        "src": "screens/steps/manager-03.jpg",
        "viewport": "desktop",
        "title": "Assign the next room",
        "caption": "Reviewed ATM, staff member, room and the next free time slot, in hotel time.",
        "hotspot": {
          "x": 25.5,
          "y": 71,
          "w": 22,
          "h": 10
        },
        "action": "Choose the staff member"
      },
      {
        "src": "screens/steps/manager-04.jpg",
        "viewport": "desktop",
        "title": "Confirm the details",
        "caption": "Start and finish are worked out from the ATM's time target.",
        "hotspot": {
          "x": 25.5,
          "y": 89,
          "w": 18.5,
          "h": 6.5
        },
        "action": "Assign Room 102 to Joseph"
      },
      {
        "src": "screens/steps/manager-05.jpg",
        "viewport": "desktop",
        "title": "Room assigned",
        "caption": "Assigned, and visible in who is doing what across the shift.",
        "hotspot": {
          "x": 24.5,
          "y": 2,
          "w": 48,
          "h": 13
        },
        "action": "Done"
      }
    ]
  },
  {
    "id": "employee",
    "portal": "Line staff",
    "title": "Do the work, step by step",
    "summary": "Line staff check in, open the room, tick every step and send it to the team leader for a check.",
    "screens": [
      {
        "src": "screens/steps/employee-01.jpg",
        "viewport": "mobile",
        "title": "Check in",
        "caption": "Today's shift, and the next room to do.",
        "hotspot": {
          "x": 62,
          "y": 18.5,
          "w": 34,
          "h": 6
        },
        "action": "Check in"
      },
      {
        "src": "screens/steps/employee-02.jpg",
        "viewport": "mobile",
        "title": "Open the room",
        "caption": "The ATM's steps, with Report issue always one tap away.",
        "hotspot": {
          "x": 6,
          "y": 9.5,
          "w": 88,
          "h": 7
        },
        "action": "Start room task"
      },
      {
        "src": "screens/steps/employee-03.jpg",
        "viewport": "mobile",
        "title": "Work the steps",
        "caption": "Tick each step as it is done.",
        "hotspot": {
          "x": 87,
          "y": 22.5,
          "w": 8,
          "h": 4.5
        },
        "action": "Tick step 1"
      },
      {
        "src": "screens/steps/employee-04.jpg",
        "viewport": "mobile",
        "title": "All steps done",
        "caption": "Every step ticked. Save the final room check.",
        "hotspot": {
          "x": 5,
          "y": 72.5,
          "w": 89,
          "h": 6
        },
        "action": "Save the final room check"
      },
      {
        "src": "screens/steps/employee-05.jpg",
        "viewport": "mobile",
        "title": "Sent for checking",
        "caption": "The room goes to the team leader to check.",
        "hotspot": {
          "x": 4,
          "y": 11,
          "w": 90,
          "h": 12
        },
        "action": "Done"
      }
    ]
  }
];
