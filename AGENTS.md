Build a modern SaaS web application called “Editzy” — a marketplace for verified mobile video editors and creators.

IMPORTANT:
For now DO NOT use any backend.
DO NOT use Supabase, Firebase, databases, or authentication providers.
Use ONLY:

React

Next.js

TypeScript

TailwindCSS

Framer Motion

LocalStorage for all data persistence

Dummy/mock data

The app should feel fully functional using localStorage and mocked APIs.

==================================================
PRODUCT IDEA

Editzy helps creators hire verified mobile video editors.

Editors can:

Create profiles

Upload portfolios

Apply for verification

Accept editing tasks

Chat with creators

Deliver edited videos

Track earnings

Creators can:

Browse editors

Post projects

Chat with editors

Approve deliveries

Track projects

The platform should look:

Premium

Modern

Minimal

Gen Z focused

Similar quality to Linear, Notion, Stripe, Framer

==================================================
DESIGN SYSTEM

Use:

Dark/light mode

Modern gradients

Rounded cards

Glassmorphism effects

Smooth animations

Beautiful typography

Responsive design

Sticky navbar

Dashboard sidebars

Animated hover effects

Framer Motion transitions

Primary colors:

Black

White

Purple gradients

Soft blue accents

The UI should feel:

Premium startup

Creator economy focused

Very polished

==================================================
LANDING PAGE

Create a stunning landing page with:

Navbar

Logo

Features

How it Works

Pricing

Become Editor

Login button

Hero Section
Headline:
“Hire Verified Video Editors Starting at ₹500”

Subheadline:
“Connect with skilled mobile editors for Reels, Shorts, YouTube videos, podcasts, gaming edits, and more.”

Buttons:

Hire an Editor

Become an Editor

Add:

Animated dashboard preview

Floating cards

Editor profiles

Video preview mockups

Stats Section

500+ creators

1200+ editors

10k+ videos delivered

How It Works
For creators and editors

Categories

Shorts Editors

Gaming Editors

Podcast Editors

Documentary Editors

Meme Editors

Featured Editors Section
Display beautiful editor cards with:

Name

Rating

Niche

Price

Portfolio preview

Verified badge

Testimonials

Pricing Section

FAQ

Footer

==================================================
ROUTES/PAGES

Create these pages:

/
/editors
/editor/[id]
/creator/dashboard
/editor/dashboard
/projects
/chat
/verification
/login
/signup

==================================================
AUTHENTICATION

Use fake authentication with localStorage.

Allow:

Sign up as Creator

Sign up as Editor

Store current logged-in user in localStorage.

Use protected routes.

==================================================
EDITOR FLOW

EDITOR DASHBOARD FEATURES:

Dashboard Overview

Earnings

Active projects

Pending projects

Ratings

Notifications

Portfolio Management

Upload sample videos

Add YouTube links

Add Instagram links

Add editing niche

Verification Flow
Create multi-step onboarding:

STEP 1:
Basic details

STEP 2:
Select niches

STEP 3:
Upload portfolio

STEP 4:
Skill test submission

STEP 5:
Verification status

Use fake verification logic with localStorage.

Add badges:

Verified

Beginner

Pro Editor

Project Marketplace
Editors can:

Browse available projects

Accept projects

Reject projects

Track deadlines

Chat System
Create beautiful real-time style UI using local state.

Features:

Chat bubbles

Attachments

Typing animation

Online status

Deliveries
Editors can:

Upload final video

Add notes

Mark as delivered

==================================================
CREATOR FLOW

CREATOR DASHBOARD FEATURES:

Dashboard

Active projects

Total spent

Favorite editors

Notifications

Post Project
Fields:

Project title

Description

Budget

Deadline

Editing style

Platform type

Save projects to localStorage.

Browse Editors
Beautiful filtering system:

Niche

Budget

Ratings

Delivery speed

Hire Flow
Creators can:

Send request

Assign project

Chat with editor

Delivery Review
Creators can:

Approve project

Request revisions

Rate editor

==================================================
CHAT SYSTEM

Create a modern Discord/Slack-style chat UI.

Features:

Sidebar conversations

Chat messages

Emoji button

Attachments

Typing indicators

Online/offline UI

Use dummy messages stored in localStorage.

==================================================
ADMIN PANEL

Create hidden admin route:
/admin

Admin can:

Approve editors

Reject verification

View projects

View users

Manage featured editors

Use dummy admin credentials.

==================================================
DUMMY DATA

Generate:

20 fake editors

15 fake creators

30 fake projects

Fake chats

Fake reviews

Fake portfolios

Use realistic creator economy data.

==================================================
ANIMATIONS

Add:

Page transitions

Card hover animations

Loading skeletons

Animated counters

Smooth modal animations

Floating gradients

==================================================
IMPORTANT

This should feel like a REAL startup MVP.

Focus heavily on:

UI polish

UX

Responsiveness

Dashboard quality

Premium feel

Even though it uses localStorage only, it should appear production ready.

Generate:

Full frontend structure

Components

Layouts

Pages

Mock data

LocalStorage services

Beautiful UI

Responsive dashboards

Clean scalable code structure