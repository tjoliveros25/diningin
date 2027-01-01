# Turn on sign-in and online plans

DiningIn works without this. Follow these steps when you want planners to sign in and keep plans online, so they can open the same plan on any computer or tablet. It takes about 15 minutes and uses a free [Supabase](https://supabase.com) project.

Copyright © 2026 Tristan James Oliveros. All rights reserved. See [LICENSE](../LICENSE).

## What you get in this stage

- **Sign in with an email link.** No passwords. The link signs you in on the device where you open it.
- **Save a plan online.** After that, every change saves automatically, and the cloud button in the top bar shows a green dot.
- **Open your plans anywhere.** Sign in on another device and choose the plan under **Online plans**.
- **No silent overwrites.** If someone else saved a newer version, DiningIn asks which one to keep.

Inviting co-planners and door staff by email is the next stage.

## 1. Create the project

1. Sign in at [supabase.com](https://supabase.com) and choose **New project**.
2. Name it `DiningIn`, pick a strong database password (keep it somewhere safe; DiningIn never needs it), and pick a **United States** region, such as East US. The Privacy Policy tells people their data is stored in the United States, so keep the two in step.
3. Wait a minute while it starts.

## 2. Create the tables and rules

1. In the project, open **SQL Editor** and choose **New query**.
2. Paste the whole of [`schema.sql`](schema.sql) and choose **Run**.

This creates a `plans` table and a `plan_members` table, with row-level security: a signed-in person only ever sees plans they belong to. Running it again is safe.

## 3. Allow the sign-in links to come back to DiningIn

Open **Authentication → URL Configuration**.

- **Site URL:** your DiningIn web address, `https://diningin.vercel.app/app/`.
- **Redirect URLs:** add each address where you open the planner:
  - `https://diningin.vercel.app/app/**`
  - `http://127.0.0.1:8765/app/**` (the local launcher)

Only addresses on this list can receive a sign-in link.

## 4. Put your two public values in DiningIn

Open **Project Settings → API Keys** (or the **Connect** button at the top) and copy:

- the **Project URL**, like `https://abcdefghijklmnop.supabase.co`
- the **publishable key**, which starts with `sb_publishable_` (an older project may show an `anon` key instead; that works too)

Paste them into [`app/cloud-config.js`](../app/cloud-config.js):

```js
window.DININGIN_CLOUD = {
  url: "https://abcdefghijklmnop.supabase.co",
  publishableKey: "sb_publishable_..."
};
```

Both values are meant to be public, so it's fine to commit them. **Never** put a secret key (`sb_secret_...`) or the `service_role` key in this file. DiningIn refuses to start the cloud if it sees one.

Then push to GitHub; Vercel redeploys on its own.

## 5. Try it

1. Open the planner. A cloud button appears in the top bar, next to Organize.
2. Choose it, enter your email and choose **Email me a sign-in link**.
3. Open the link from the email on the same device. You're signed in.
4. Choose the cloud button again, then **Save this plan online**. The dot turns green.
5. On a second device, sign in the same way and open the plan from **Your plans**.

## Your promises in the Privacy Policy and Terms

`privacy.html` and `terms.html` make promises on your behalf. Turning on online plans means keeping them:

- **Only look at a plan's contents** to run the service, to fix a problem someone asked about, for security, or when the law requires it.
- **Tell people by email** about a breach that affects them, and before a change to the policy that affects how their information is used.
- **Give at least 30 days' notice** to signed-in users before shutting DiningIn down.
- **Answer requests** to see, correct or delete someone's information. You can delete a user under Authentication → Users, and a plan in the Table Editor.
- **Keep the data in a United States region** (step 1).
- **Turn on two-step sign-in** for your Supabase, Vercel and GitHub accounts. Whoever controls them controls the data.

If any of this changes, update the policy pages and their "Effective" date.

## Good to know

- **Email limits.** Supabase's built-in email only delivers to addresses that are members of your Supabase project's team, and only 2 emails an hour on every plan. That's fine while you are the only planner (your own address is on the team). Before a co-planner signs in, connect your own email service under **Authentication → Emails → SMTP Settings** (Resend, Brevo or Amazon SES all work), then raise the limit under **Authentication → Rate Limits**.
- **Each sign-in link** can be requested once a minute and expires after an hour.
- **Turning it off:** empty the two values in `app/cloud-config.js`. DiningIn goes back to saving on each device only. Online plans stay in Supabase until you delete them there.
- **Privacy.** Guest names, meals and dietary notes in online plans are stored in your Supabase project. Only people with access to a plan can read it, and you can delete plans or the whole project at any time.
- **Free plan.** Supabase's free projects pause after a period with no activity. Open the planner (or the Supabase dashboard) in the weeks before your event so it's awake on the night.
