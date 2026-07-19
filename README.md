# CarePoint365 — Time & Attendance Monitor

A live staff attendance monitoring dashboard built with React,
designed to mirror the Time & Attendance module of CarePoint365
care management software.

## 🔗 Live Demo
[View Live Dashboard](https://care-point-attendance.vercel.app/)

## Features
- **Live clock** — real-time clock updating every second
- **KPI cards** — on shift, late, absent, upcoming and attendance rate
- **Staffing chart** — staff on duty by hour with colour coding
  (green = good coverage, amber = medium, red = low)
- **Filter buttons** — filter staff by status instantly
- **Search** — search by name or role
- **Attendance log** — full table with clock-in/out times and status badges
- **Late detection** — automatically flags staff who clocked in late

## Colour Coding
- 🟢 Green — On Shift / good coverage
- 🟡 Amber — Late / medium coverage  
- 🔴 Red — Absent / low coverage
- 🔵 Blue — Upcoming shift
- ⚫ Grey — Shift completed

## React Concepts Used
- **useState** — filter, search and live clock state
- **useEffect with setInterval** — live clock updating every second
- **useEffect cleanup** — `clearInterval` on unmount to prevent memory leaks
- **Conditional styling** — colours change based on status
- **Array filtering** — chained filter for status + search

## Built For
This project was built as a demonstration for CarePoint365
(carepoint365.co.uk) — a UK care management and workforce
automation platform built on Microsoft 365.

## Tech Stack
React · Recharts · Lucide React · JavaScript · CSS-in-JS

## Part of CarePoint365 Demo Portfolio
| Project | Link |
|---|---|
| Time & Attendance | [view](https://care-point-attendance.vercel.app/) |
| Recruitment Pipeline | coming soon |
| Care Home Dashboard | coming soon |
