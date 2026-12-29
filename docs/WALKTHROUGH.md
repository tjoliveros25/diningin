# Seatsmith walkthrough

This guide plans a whole event from start to finish. It uses the built-in Dining Out example, but every step is the same for a wedding, gala, school formal or conference. Each step has a screenshot from the planner.

[← Back to the README](../README.md)

**Contents**

1. [Open the planner](#1-open-the-planner)
2. [Start a project](#2-start-a-project)
3. [Pick a starting layout](#3-pick-a-starting-layout)
4. [Set the room size](#4-set-the-room-size)
5. [Add and adjust tables](#5-add-and-adjust-tables)
6. [Import your guest list](#6-import-your-guest-list)
7. [Seat your guests](#7-seat-your-guests)
8. [Let Auto-seat do a first pass](#8-let-auto-seat-do-a-first-pass)
9. [Event settings: groups, colours and a PIN](#9-event-settings-groups-colours-and-a-pin)
10. [Add your helpers](#10-add-your-helpers)
11. [Move the plan to the door tablet](#11-move-the-plan-to-the-door-tablet)
12. [On the night: check-in](#12-on-the-night-check-in)
13. [The guest guide](#13-the-guest-guide)
14. [Afterwards: roster and summary](#14-afterwards-roster-and-summary)
15. [Reference: menus, roles, shortcuts and tips](#15-reference)

---

## 1. Open the planner

Double-click `Start Seatsmith.bat` (Windows) or run `python3 seatsmith_server.py` (macOS and Linux), then choose **Open the planner**. You can also open `app/index.html` straight in a browser, or use the Seatsmith website.

![The planner with the Dining Out example open](walkthrough/00-planner.jpg)

The screen has four parts:

- **Top bar:** the project name, the five tabs (Floor plan, Check-in, Guide, Roster, Summary), the role button, undo and redo, and the Organize, Admin and Help menus.
- **Guest list** on the left: the counts, search, filters and every guest.
- **Tables bar:** tables or venue pieces to drop onto the floor.
- **Floor plan:** the room drawn to scale, with the key and guide panels at the top right.

> When you run it with the launcher, every change is saved to `plans/plan.json` in your folder, and a backup goes into `plans/backups/` each time you start it.

## 2. Start a project

Choose **Organize → New project**, or open the link `/app#new`.

![New project: event types, name, date, expected guests and colour theme](walkthrough/01-new-project.jpg)

1. Pick the kind of event. It sets up guest groups, meal choices and roles to match. Military Dining Out or Dining In adds the head table, POW/MIA table, grog bowl and Mr. Vice.
2. Enter the project name, the date and how many guests you expect.
3. Pick a colour theme for the floor plan. **Mess night** is navy and gold.
4. Tick **Fill with sample guests** if you want to try things first. Choose **Create project**.

You can rename the project at any time with the name box in the top bar. Undo (Ctrl+Z) brings back the plan you had before.

## 3. Pick a starting layout

Choose **Organize → Layouts**. Each layout is sized to your attending guests.

![Start with a layout: banquet, rounds, stage, long rows or briefing rows](walkthrough/02-layouts.jpg)

Dining Out banquet, rounds around a dance floor, stage and rounds, long rows and briefing rows are all included. **Start from scratch** gives you an empty room. Leave **Seat attending guests automatically** ticked to have everyone placed straight away.

## 4. Set the room size

Choose **Organize → Room size and name**, or click the room's name tab twice.

![Room settings: name, feet or meters, width and length](walkthrough/03-room-size.jpg)

Enter the width and length in feet or meters, or drag the room's corners on the plan. The panel shows the floor area and roughly how many seated diners fit. Anything that won't fit, such as a table outside the walls, is drawn in red. **Fit room to tables** shrinks or grows the room around your tables.

Need a second space, such as a cocktail lounge or an overflow hall? Choose **+ Add room** in the room bar. Each room has its own size and tables.

## 5. Add and adjust tables

Click a tile in the tables bar to add it, or drag it onto the floor. Set the number of seats with − and + under the tile first. The switch at the left end of the bar flips between **Tables** and **Venue pieces** (dance floor, stage, podium, bar, buffet, grog bowl, entrance, exit, restroom, areas and labels).

![A selected table with its toolbar: seats, Arrange, rotate, copy, delete and Details](walkthrough/04-table-toolbar.jpg)

Click a table to select it. Its toolbar lets you:

- change the number of seats with − and +
- **Arrange** the seats: all round, one side, both sides, the ends, or a half circle facing the stage
- rotate it, copy it or delete it
- open **Details** for the label, colour and more

Drag any edge or corner handle to resize a table. Tables keep their size when you remove seats, and **Fit to seats** in Details shrinks one back to fit. **Single seat** is a lone chair, for a photographer, a podium chair or an overflow seat. Right-click anything for a quick menu.

## 6. Import your guest list

Choose **Import list** under the guest list, or **Organize → Import guest list**.

![Import attendance list: paste rows or choose a file](walkthrough/05-import.jpg)

Paste rows from Excel, Google Sheets or a sign-up form export, or choose a `.csv` or `.txt` file. Use the columns Name, Group, RSVP and Meal, or include a header row with any of: First, Last, Name, Group, RSVP, Meal, Dietary, Notes. For example:

```csv
Name,Group,RSVP,Meal
Jordan Hughes,AS 300,Yes,Beef
Riley Tran,Guests,Pending,
```

Tick **Replace the current list** only if you want to start over; it clears every seat. To add one person, choose **Add guest**.

## 7. Seat your guests

There are three ways to seat someone:

- drag a guest from the list onto a seat
- click an empty seat and pick a guest
- click a seated guest's seat to move, swap or unassign them

![Seat options: the guest's details, Unassign, Edit guest, Check in, colour codes and Swap with](walkthrough/06-seat-popup.jpg)

The seat card also sets a seat as **Reserved** or **Accessible**, adds a colour code (such as VIP or needs assistance), and swaps two guests.

Dragging a seat moves it around its table with whoever sits in it: anywhere around a round table, or along any side of a square or rectangular one. To move just the guest's name to another seat, hold Ctrl while dragging, or choose **Name** next to **Drag moves** in the room bar (easiest on a tablet). Dropping a seat on another swaps them, and **Space evenly** in Arrange tidies them back. The video `demos/seat-moving-demo.mp4` shows all of this.

## 8. Let Auto-seat do a first pass

Choose **Admin → Auto-seat attending guests**. It keeps each group together, puts the head table party at the head table, gives accessible seats to guests who need them, and never uses the POW/MIA table or reserved seats.

![After Auto-seat: a message says how many were seated and whether any still need a seat](walkthrough/07-auto-seat.jpg)

If someone is left over, the message tells you, and the guest list's **Need seat** filter shows who. Add a table or seats, then run it again. **Admin → Clear all seat assignments** starts over (reserved seats and the guest list stay). Undo works for both.

## 9. Event settings: groups, colours and a PIN

Choose **Organize → Event settings**.

![Event settings: name, date, event type, seating style, PIN, time format, colour theme, groups and meals](walkthrough/08-event-settings.jpg)

Here you can:

- change the event type and switch between assigned seats and open seating
- pick the floor plan's colour theme
- choose the **Time format**: 12-hour (6:30 PM), 24-hour (1830), or both (6:30 PM with 1830 underneath). It's used for the agenda, doors, check-in times and the guest Guide. A new Dining Out starts on both, so guests who don't read military time can follow along; other events start on 12-hour. The same choice is under **Edit guide** in the Guide tab.
- add, rename, recolour or remove guest groups (AS 100 to AS 400, cadre, families, sponsors and so on)
- edit the seat colour codes and the meal options
- set a **Planner PIN** so door staff can't switch their device back to Planner

## 10. Add your helpers

Choose **Admin → People and permissions**.

![People and permissions: a grid of roles and what each can see, plus named people with optional PINs](walkthrough/09-people.jpg)

Tick exactly what each role may use (floor plan, guest list, check-in, roster, summary, admin), or add your own role, such as Usher. Then add each helper by name with a role and an optional PIN.

On each helper's device, they tap the role button in the top bar and pick their name or role:

![Who is using this device: people and roles to pick from](walkthrough/16-roles.jpg)

## 11. Move the plan to the door tablet

The planner saves in the browser it's open in, with no account needed. To keep a copy, or use the same plan on another device, save it to a file.

![Organize menu: Save to a file and Open a saved file at the top](walkthrough/18-plan-file.jpg)

1. On the planner's computer, choose **Organize → Save to a file** (`Ctrl+S`). A `.seatsmith.json` file goes to your downloads. Send it to the tablet, for example by email or a shared drive.
2. On the tablet, open the planner and choose **Organize → Open a saved file** (`Ctrl+O`), then pick the file. You can also drag it onto the planner window, or use **Open a saved plan** on the homepage. Seatsmith asks before it replaces the plan that's open.
3. Tap the role button on the tablet and pick **Door staff**.

Under the menu item, Seatsmith shows whether the plan has changed since your last file, so you know when to save again.

**Organize → Share and export** has the same **Save to a file** button, plus **Copy roster** for Excel or Sheets and **Copy plan file**, which copies the plan as text you can paste on the other device.

![Share: save to a file, copy the roster as CSV, copy the plan file, or load a plan](walkthrough/15-share.jpg)

With the launcher running, **Save roster.csv to folder** writes `exports/roster.csv`.

**If online plans are turned on** (see [supabase/SETUP.md](../supabase/SETUP.md)), there's an easier way. Choose the cloud button next to Organize, sign in with the email link, and choose **Save this plan online**. On the tablet, sign in with the same email and open the plan from **Your plans**. Under **Your account and data** in the same dialog you can read the Privacy Policy or delete your account; the **Delete** button next to a plan you own removes it online. Changes save automatically, and a green dot on the cloud button means the online copy is up to date.

## 12. On the night: check-in

Open the **Check-in** tab, or the link `/app#checkin`.

![Check-in: counts, search, filters, the guest list and a Tables panel](walkthrough/10-checkin.jpg)

Type a few letters of a name to find a guest. Filter by **Not here yet**, **Checked in**, **Walk-ins** or **No seat**. The Tables panel shows each table's here / seated / seats count, and clicking a table lists its guests.

Tapping a guest or **Check in** opens their card:

![Check-in card: the guest's group, RSVP and meal, their table and seat on a small map](walkthrough/11-checkin-card.jpg)

It shows their details, table and seat, and a small map of the table. If they have no seat, the card lists every open seat and suggests one; **Pick on the map instead** lets you tap a seat on the floor plan. **Add walk-in** at the top adds someone who wasn't on the list.

## 13. The guest guide

The **Guide** tab is what guests see on their phone. Give guests a **guest copy**: choose **Organize → Share and export → Save a guest copy** and share that file. It opens straight to the Guide in guest view.

![Guide: find your seat, doors open and close, the agenda, and locations and directions](walkthrough/12-guide.jpg)

It has find-your-seat, doors open and close, the agenda, and directions to restrooms, coat check, exits and parking. Choose **Edit guide** to change any of it and to pick which parts viewers see. The guide panel on the floor plan shows the same information and marks what's happening now.

For privacy, guests see everyone as first name and last initial, on the plan and in the Guide. To find their seat they type their first and last name; part of a name isn't enough. The guest copy doesn't contain full names, RSVPs, meals, notes or colour codes at all, so nothing private is in the file you share. Sections you hide from viewers are left out of it too.

## 14. Afterwards: roster and summary

The **Roster** tab lists every table and who sits where, with meals and dietary notes. **Copy as spreadsheet (CSV)** puts it on the clipboard for Excel or Google Sheets.

![Seating roster: still need a seat, then each table with its guests and meals](walkthrough/13-roster.jpg)

The **Summary** tab gives the counts: invited, attending, pending, declined, seated, checked in and open seats, plus seating by group, meal counts and table fill.

![Summary: RSVP status, seated by group, meal counts and table fill](walkthrough/14-summary.jpg)

**Admin → Activity log** records who did what and when: check-ins, walk-ins, seat changes, guest edits, imports, auto-seat, layout changes and sign-ins. It's saved inside the plan and can be copied as CSV.

---

## 15. Reference

### Menus

- **Organize:** save to a file, open a saved file, new project, layouts, room size and name, event settings, import guests, share and export, and switching who is using this device.
- **Admin** (planners): auto-seat, clear all seats, people and permissions, and the activity log.
- **Help:** getting started, keyboard shortcuts, questions and answers, how roles work.
- **View** (right end of the room bar): show or hide the guide panel, the key and the tables bar.

### Roles

- **Planner:** everything.
- **Door staff:** Floor plan, Check-in, Guide and Roster. Check guests in, add walk-ins and seat them. Can't change the layout or see the Summary.
- **Viewer:** Floor plan and Guide only. No guest list, roster or check-in. Names show as first name and last initial, and seat pop-ups show just that and the seat.

Switch roles with the role button in the top bar. Set a PIN under **Organize → Event settings**. Roles and PINs are convenience locks for one device, not security.

### Keyboard shortcuts

Press **?** in the planner for this list.

| Key | Does |
| --- | --- |
| `?` | Show all shortcuts |
| `1`–`5` | Switch tabs, in the order shown (when no seat is highlighted) |
| `/` | Search guests |
| `T` | Light or dark mode |
| `G` / `L` | Show or hide the guide panel / the key |
| `F` | Center the room on screen |
| `1`–`9` / `0` | Give the highlighted seat a colour code / clear it |
| `+` / `−` | Add or remove a seat on the selected table |
| `R` / `Shift+R` | Rotate 15° right / left |
| Arrow keys | Nudge 6 in (with Shift: 5 ft) |
| `]` / `[` | Bring to front / send to back |
| `Ctrl+C` / `Ctrl+V` | Copy / paste a table |
| `Ctrl+D` | Duplicate |
| `Ctrl+L` | Lock or unlock |
| `Delete` | Delete the selected item |
| `Ctrl+S` | Save the plan to a file |
| `Ctrl+O` | Open a saved plan file |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / redo |
| `Esc` | Clear selection and close menus |
| `Ctrl` + scroll | Zoom |

### Handy to know

- Right-click a table, seat, wall or empty floor for quick actions.
- Click a seat to highlight it, then press 1 to 9 to give it a colour code, or 0 to clear it. Edit the codes under **Organize → Event settings**.
- The key and guide panels sit at the top right of the floor plan. Click a panel's title to fold it down to a small tab. The floor plan is fitted into the space beside them, so they don't cover tables.
- The guest list sits beside the Floor plan and Roster. Check-in, Guide and Summary have their own lists, so they use the full width. If you hide the guest list, the **Guests ›** tab on the left edge brings it back.
- The tip at the bottom of the floor plan can be closed with its ×.
- The planner matches the homepage: navy text on linen, or navy in dark mode. Choosing light or dark on the homepage carries over to the planner.

### Homepage designs

`index.html` is a copy of the Evening design. `home-linen.html` and `home-modern.html` are the other two, and `templates.html` shows all three side by side. Copy the one you want over `index.html` to switch.

- **Evening:** navy, brass and ivory, with a light mode in linen and gold. It opens in whichever matches the visitor's device. The gold-line plan is a demo of a sample Dining Out that you take by role: Planner (draw the room, add guests, seat everyone), Door staff (check guests in, watch the room fill) and Guests (find your seat, follow the evening), with a phone showing the guest guide.
- **Linen:** the planner's linen and ink, a wall of escort cards guests can search, and the Dining Out plan with its traditions labelled.
- **Modern:** a clean product page whose hero is a small working planner with an **Auto-seat** button.

---

Copyright © 2026 Tristan James Oliveros. All rights reserved. See [LICENSE](../LICENSE).
