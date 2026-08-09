# ABTalks — AI Usage Log

This document records the AI-assisted development process used to design and build the ABTalks redesign.

## 1. Project Goal

The goal was to reimagine ABTalks as a mobile-first 60-day coding challenge platform for Indian college students.

The hackathon required three core experiences:

* Landing Page: `/`
* Student Dashboard: `/dashboard`
* Challenge Day: `/day/12`

The application was designed primarily for students using mobile devices, with the judging viewport specified as 390px.

---

## 2. Product and UX Development

AI was used as a product and UX development assistant to explore the structure and experience of the platform.

The redesign focused on:

* Making the purpose of the 60-day challenge immediately understandable.
* Encouraging students to maintain a daily learning streak.
* Showing meaningful progress throughout the challenge.
* Making daily tasks easy to understand.
* Making proof-of-work submission simple.
* Giving students motivation when they miss a day.
* Creating a more engaging experience than a basic task list.

The resulting experience includes:

* 60-day challenge progress
* Current streak
* Daily mission cards
* XP and achievement indicators
* Badges
* Student standing / leaderboard
* Builder Coach
* Challenge progress
* GitHub proof-of-work submission
* LinkedIn proof-of-work submission
* Recovery messaging for missed days

---

## 3. Landing Page

AI-assisted design and implementation were used to create the landing page.

The landing page was designed to answer three questions quickly:

1. What is ABTalks?
2. Why should a student participate?
3. What happens during the 60-day challenge?

The page communicates the challenge concept, learning tracks, progress model and motivation to begin the journey.

---

## 4. Student Dashboard

AI-assisted development was used to implement the student dashboard.

The dashboard includes:

* Current streak
* Today's mission
* Challenge progress
* Overall completion
* XP
* Achievements
* Badges
* Student standing
* Leaderboard information
* Builder Coach guidance

The dashboard was designed so that the most important action for the current day is visible first.

---

## 5. Challenge Day

AI-assisted development was used to create the Day 12 challenge experience.

The challenge screen provides:

* Day number
* Challenge title
* Task description
* Expected outcome
* Step-by-step progress
* Build guidance
* GitHub repository / commit proof
* LinkedIn post proof
* Submission controls

The goal was to make the daily challenge feel like a guided mission rather than a simple assignment.

---

## 6. Thoughtful UX Feature — Builder Coach

A Builder Coach concept was introduced as an additional experience beyond the minimum requirements.

The Builder Coach is designed to provide contextual guidance to students during their coding journey.

Possible guidance areas include:

* Project ideas
* Study planning
* SQL / DBMS
* React
* Resume preparation
* Internship preparation
* Coding consistency

The intention is to reduce the friction students face when they know they should build something but do not know what to do next.

---

## 7. Missed-Day Recovery

A recovery experience was added for students who miss a challenge day.

Instead of presenting a missed day as failure, the interface encourages the student to continue the journey.

The design principle is:

> Missing one day should not make a student abandon a 60-day journey.

This was included to address the hackathon requirement to consider real-world edge cases.

---

## 8. Frontend Development

The application was implemented using React and Vite.

AI-assisted development was used for:

* React component creation
* UI implementation
* Responsive layouts
* Routing
* Component restructuring
* CSS styling
* Debugging
* Build error resolution
* Mobile viewport optimization

The interface was tested with the hackathon's 390px mobile viewport requirement in mind.

---

## 9. Demo Data

The required judging routes use deterministic demo data so that the application can be opened directly without requiring authentication.

This approach follows the hackathon requirements, which explicitly state that:

* Authentication is out of scope.
* Real user accounts are out of scope.
* A production database is out of scope.
* Mocked data is acceptable.

This ensures the judges can directly open the required routes and see a complete experience.

---

## 10. Supporting Backend

A supporting Express backend was also developed during the project.

The backend includes functionality for:

* Signup
* Login
* JWT-based authentication
* Protected mission endpoints
* XP
* Streaks
* Badges
* Leaderboard data
* Local JSON data persistence

The backend was treated as supporting functionality rather than a requirement for the judging routes.

The public judging experience remains accessible using demo data without requiring an account.

---

## 11. Deployment

The project was pushed to a public GitHub repository and deployed using Vercel.

The deployed application was tested after deployment.

The required routes were verified:

```text
/
/dashboard
/day/12
```

All three routes are intended to be directly accessible for automated judging.

---

# 12. Prompt History

The following are representative prompts used during the AI-assisted development process.

## Product and UX

* "Help me redesign ABTalks for the hackathon problem statement with a mobile-first experience."
* "Design the three required experiences: landing page, student dashboard and challenge day."
* "Make the platform motivating for Indian college students completing a 60-day coding challenge."
* "Add a thoughtful feature that improves the student experience."
* "Handle edge cases such as a first day with no streak and a missed day."

## Dashboard

* "Create a student dashboard showing streak, today's task, progress, achievements and leaderboard."
* "Make the dashboard feel modern and engaging for college students."
* "Add XP, badges and student standing to the dashboard."
* "Create a Builder Coach concept that helps students with projects, learning and career preparation."

## Challenge Day

* "Create a complete Day 12 challenge screen."
* "Show the task clearly and explain what the student needs to build."
* "Add GitHub repository/commit and LinkedIn proof-of-work submission."
* "Make the challenge experience feel like a guided daily mission."

## Visual Design

* "Make the ABTalks interface modern and Gen-Z friendly."
* "Use a mobile-first design."
* "Optimize the interface for a 390px mobile viewport."
* "Improve the cards, progress indicators, streaks, badges and mission experience."

## React / Vite Development

* "Implement the ABTalks redesign using React and Vite."
* "Create the required routes for the landing page, dashboard and Day 12."
* "Connect the screens and make the navigation work."
* "Fix the React/Vite errors and rewrite the affected components."
* "Make the frontend responsive and suitable for mobile judging."

## Backend

* "Connect the frontend with the existing backend functionality."
* "Implement supporting signup and login functionality."
* "Implement mission, XP, streak, badge and leaderboard functionality."
* "Use local data for functionality that does not require a production database."

## Debugging

* "Fix the Vite build error."
* "Fix the React parsing error."
* "Rewrite the affected file so the application runs correctly."
* "Check the project structure and help me run the application."

## GitHub and Deployment

* "Help me initialize and connect the project to GitHub."
* "Help me push the ABTalks project to a public GitHub repository."
* "Help me deploy the React/Vite project to Vercel."
* "Verify that the three required routes work after deployment."
* "Prepare the repository for the hackathon submission."

---

# 13. AI-Assisted Development Statement

AI was used throughout the project as a development, debugging, product-design and UX assistant.

The development process involved using AI to generate and modify implementation ideas, troubleshoot errors, improve the interface, structure the user experience and prepare the project for deployment.

The resulting application was reviewed and tested during development, including verification of the required judging routes after deployment.

This AI Usage Log is included in the repository so the development process can be reviewed alongside the implemented features.
