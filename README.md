<p align="center">
  <img src="docs/readme/banner.svg" alt="Seatsmith: seating plans drawn to scale, from the first RSVP to the last walk-in" width="100%">
</p>

<p align="center">
  <img src="docs/readme/badges/license.svg" alt="Copyright: all rights reserved">
  <img src="docs/readme/badges/build.svg" alt="Build: none needed">
  <img src="docs/readme/badges/data.svg" alt="Your data stays on your device">
  <img src="docs/readme/badges/python.svg" alt="Local saves: Python 3.8+">
</p>

<p align="center">
  <a href="https://seatsmith-lemon.vercel.app/"><b>Live site</b></a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="docs/WALKTHROUGH.md">Walkthrough</a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#privacy-terms-and-security">Privacy</a>
</p>

Seatsmith is a free seating planner for formal events. Draw the room to its real size, set your tables, seat every guest, then run the door on the night. It's built around a military Dining Out, and it works just as well for weddings, galas, school formals, conferences and community dinners.

It's plain HTML and JavaScript. There's nothing to install or build, and guest lists stay in your own browser.

<p align="center"><b>Live site:</b> <a href="https://seatsmith-lemon.vercel.app/">seatsmith-lemon.vercel.app</a> · <a href="https://seatsmith-lemon.vercel.app/app/">Open the planner</a></p>

<p align="center">
  <img src="docs/readme/demo.gif" alt="The homepage demo, role by role: a planner draws the room, imports 89 guests and auto-seats them by group; door staff check Riley Abbott in and play the evening; a guest finds Lila Abbott's seat and follows the order of the evening" width="720">
</p>

## Quick start

**Run it on your computer** (saves your plan to a file in this folder):

| On | Do this |
| --- | --- |
| Windows | Double-click `Start Seatsmith.bat` |
| macOS or Linux | Run `python3 seatsmith_server.py` in this folder |

Your browser opens the homepage at `http://127.0.0.1:8765`. Choose **Open the planner**. Keep the console window open while you work, and press Ctrl+C in it to stop. It needs Python 3.8 or newer and nothing else. The server only listens on your own computer.

**Just try it:** open `app/index.html` in your browser. Everything works, and the plan saves in that browser instead of a file. Or use the Seatsmith website.

**Download:** on GitHub, choose **Code → Download ZIP**, or clone it:

```bash
git clone https://github.com/tjoliveros25/seatsmith.git
cd seatsmith
```

New to it? The [walkthrough](docs/WALKTHROUGH.md) takes you from an empty room to the last guest checked in, with a screenshot for each step.

## What it does

| Before the event | On the night | Afterwards |
| --- | --- | --- |
| Draw the room in feet or meters, and start from a layout sized to your headcount | Door staff check guests in on a tablet | Copy a table-by-table roster into a spreadsheet |
| Round, banquet, head, sweetheart, high-top and POW/MIA tables, plus stage, bar, dance floor and more | Walk-ins get an open seat in seconds | Meal and dietary totals for the caterer |
| Import your attendance list from Excel, Google Sheets or a sign-up form | Guests find their seat and the agenda on their phone | An activity log of who changed what |
| Auto-seat each group together, then drag to fine-tune | Every table's count updates as people sit down | Keep the plan file for next year |

Three roles decide what each device can do:

- **Planner:** everything.
- **Door staff:** Floor plan, Check-in, Guide and Roster. They can check guests in and seat walk-ins, but can't change the layout.
- **Viewer:** the floor plan and the guest guide only. Guests show as first name and last initial, like *Riley A.*, and a guest types their full name to find their seat.

<p align="center">
  <img src="docs/readme/planner-light.jpg" alt="The planner in light mode: guest list, tables bar and a Dining Out floor plan" width="49%">
  <img src="docs/readme/planner-dark.jpg" alt="The planner in dark mode" width="49%">
</p>

### The homepage

The homepage (`index.html`) walks through a sample Dining Out, one role at a time. Pick **Planner** to draw the room, import the guest list and auto-seat everyone by group. Pick **Door staff** to check a guest in and play the evening as the room fills. Pick **Guests** to find a seat by name and follow the order of the evening. A phone below it shows the guest guide for the same evening. The page opens in linen and gold or in navy to match your device's light or dark setting. The **Light/Dark** button switches it, and the choice carries into the planner.

<p align="center">
  <img src="docs/readme/home-light.jpg" alt="Homepage demo in light mode: door staff have just checked in Riley Abbott" width="49%">
  <img src="docs/readme/home-dark.jpg" alt="Homepage demo in dark mode: the planner has auto-seated all 89 guests by group" width="49%">
</p>

Two other homepage designs are included, Linen and Modern. Open `templates.html` to compare all three. To use a different one, copy it over `index.html`:

```powershell
Copy-Item home-linen.html index.html     # Windows PowerShell
```

```bash
cp home-linen.html index.html            # macOS or Linux
```

## Save without an account

You don't need an account. The planner saves your plan in your browser as you work.

- **Keep a copy:** choose **Organize → Save to a file** (`Ctrl+S`). It downloads a `.seatsmith.json` file you can back up, send to another planner or reuse next year.
- **Open it again:** choose **Organize → Open a saved file** (`Ctrl+O`), drag the file onto the planner, or use **Open a saved plan** on the homepage. It works on any computer.
- **Know when to save:** the menu shows whether the plan has changed since your last file. Before a file replaces the plan you have open, Seatsmith asks first and offers to save the current one. Undo brings it back.

The file goes straight from your browser to your device and is never uploaded.

**For guests, share a guest copy.** **Organize → Share and export → Save a guest copy** makes a file with just the floor plan and the guide. Names are cut to first name and last initial, and each full name is kept only as a one-way code, so a guest who types their full name finds their seat but nobody can browse the list. RSVPs, meals, notes, colour codes, helpers and the activity log are left out. A device that opens a guest copy stays in guest view.

## Work together online (optional)

Planners can sign in with an email link and keep plans online, then open the same plan on any computer or tablet. Every change saves automatically, and if someone else saved a newer version, Seatsmith asks which one to keep. Inviting co-planners and door staff is coming next.

It needs a free Supabase project. [supabase/SETUP.md](supabase/SETUP.md) walks through it in about 15 minutes. Without it, Seatsmith works on each device exactly as described above.

## Privacy, terms and security

Seatsmith has a plain-language [Privacy Policy](privacy.html) and [Terms of Use](terms.html), linked from every page footer, the planner's Help menu and the sign-in dialog. People can delete any online plan they own, or their whole account, from the cloud button.

- Unless you turn on online plans, nothing is sent to a server. The planner runs entirely in the browser. With online plans on, a plan is stored in your own Supabase project and only its members can read it.
- The local launcher saves to `plans/` and `exports/` in this folder. Both are in `.gitignore`, so real guest names never end up on GitHub. Keep it that way.
- Fonts and code are served from the site itself, so visitors' browsers don't contact Google or any other outside service.
- `vercel.json` sends strict security headers, including a Content-Security-Policy that only allows the site itself and your Supabase project.
- Every name in the examples, screenshots and demo is made up.

## Project layout

```text
seatsmith/
├── index.html            Homepage (the Evening design)
├── home-evening.html     Homepage designs: Evening, Linen and Modern
├── home-linen.html
├── home-modern.html
├── templates.html        Compare the three designs
├── privacy.html          Privacy Policy
├── terms.html            Terms of Use
├── app/index.html        The planner
├── app/cloud.js          Optional sign-in and online plans
├── app/cloud-config.js   Your Supabase settings (empty = off)
├── app/vendor/           Supabase's browser library
├── assets/               Homepage pictures, fonts and the video's still frame
├── demos/                50-second screen recording of moving seats
├── docs/                 Walkthrough and README images
├── supabase/             Database setup for online plans
├── seatsmith_server.py   Local launcher that saves plans to files
├── Start Seatsmith.bat   Double-click launcher for Windows
├── vercel.json           Vercel settings
└── .vercelignore         Files Vercel leaves out
```

## Contact

Questions, privacy requests or a security problem: email [tristan.oliveros.dev@gmail.com](mailto:tristan.oliveros.dev@gmail.com). For bugs and ideas, open a GitHub issue, but leave guest names and other personal details out of it.

## License

Copyright © 2026 Tristan James Oliveros. All rights reserved.

Seatsmith is free to use for planning your own events, on the website or on your own computer. Copying it, changing it, hosting it for others or using its code or design elsewhere needs written permission. See [LICENSE](LICENSE) for the full terms, and email [tristan.oliveros.dev@gmail.com](mailto:tristan.oliveros.dev@gmail.com) if you'd like to use it another way.

Seatsmith is an independent project. It isn't made, approved or endorsed by the U.S. Air Force, AFROTC or the Department of Defense. The Dining Out example only shows how one kind of event can be set up.
