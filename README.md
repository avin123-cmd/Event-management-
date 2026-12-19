# EventFlow Pro

# Build a Modern Event Management Platform (React)

Create a **full-stack, production-quality Event Management Platform** with a modern UI similar to Eventbrite. The application should be built using **React.js** for the frontend and designed in a clean SaaS style using **Tailwind CSS**. The application must be responsive and optimized for desktop, tablet, and mobile.

The system has **three user roles**:

* Admin

* Event Organizer

* Attendee (Normal User)

Implement complete authentication and role-based access control.

---

# Technology Stack

Frontend

* React.js

* React Router DOM

* Tailwind CSS

* Framer Motion animations

* React Hook Form

* Axios

* React Icons

* React Hot Toast

* Context API (or Zustand)

Backend (generate if required)

* Node.js

* Express.js

Database

* MongoDB

Authentication

* JWT Authentication

* Protected Routes

* Role-based Access

Payment

* Dummy Payment Gateway (Stripe UI simulation)

* Order confirmation after payment

---

# Design Theme

Create a premium modern interface.

Colors

Primary:

#4F46E5

Secondary:

#06B6D4

Accent:

#F59E0B

Background:

#F8FAFC

Cards:

White with soft shadows

Use:

* Rounded corners

* Glassmorphism where appropriate

* Smooth transitions

* Beautiful gradients

* Professional typography

* Hero banners

* Responsive cards

* Attractive buttons

---

# User Roles

## 1. Admin

Admin has complete control over the system.

Admin Dashboard should include:

Dashboard Statistics

* Total Users

* Total Organizers

* Total Events

* Upcoming Events

* Bookings

* Revenue

* Pending Events

* Approved Events

Admin Features

Manage Users

* View all users

* Search users

* Edit user

* Suspend user

* Delete user

* Change user role

Manage Organizers

* Approve organizer registration

* Reject organizer

* Suspend organizer

Manage Events

* View all events

* Approve event

* Reject event

* Delete event

* Edit event

* Feature event

Booking Management

* View every booking

* Booking status

* Payment status

Revenue Dashboard

Charts

* Monthly Revenue

* Bookings

* Popular Events

Notifications

System Logs

Admin Profile

Settings

---

## 2. Organizer

Organizer Dashboard

Dashboard cards

* Total Events

* Active Events

* Tickets Sold

* Revenue

* Pending Bookings

Organizer can

Create Event

Fields

Event Title

Category

Description

Venue

City

Country

Google Map Link

Event Banner

Gallery Images

Start Date

End Date

Start Time

End Time

Maximum Capacity

Registration Deadline

Organizer Contact

Email

Phone

Website

Social Links

Tags

Status

Publish / Draft

Ticket Types

General

Price

Available Seats

VIP

Price

Available Seats

VVIP

Price

Available Seats

Student

Price

Available Seats

Early Bird

Price

Available Seats

Event Facilities

Parking

Food

WiFi

Certificate

Accommodation

Live Music

Workshop

Networking

Organizer should also be able to

Edit Event

Delete Event

View Event

Duplicate Event

Close Registration

Reopen Registration

See all bookings

Booking details

Attendee Name

Email

Phone

Ticket Type

Quantity

Payment Status

Booking Date

Export booking list

Download CSV

Generate QR code tickets

Organizer Profile

Revenue analytics

Graphs

Monthly Sales

Popular Events

Ticket Distribution

---

## 3. Attendee

Landing Page

Beautiful Hero

Search Events

Trending Events

Featured Events

Upcoming Events

Categories

Testimonials

Newsletter

Footer

Attendee Features

Register

Login

Forgot Password

Browse Events

Filter

Search

Categories

Location

Price

Date

Popular

Newest

Each Event Card should display

Banner

Title

Organizer

Location

Date

Price

Remaining Seats

Category

Ratings

Clicking opens Event Details

Event Details

Large Banner

Gallery

Description

Agenda

Facilities

Location Map

Organizer Information

Reviews

Available Ticket Types

General

VIP

VVIP

Student

Early Bird

Booking Section

Select Ticket Type

Select Quantity

Seat availability

Live total calculation

Coupon Code

Proceed to Checkout

Checkout Page

Booking Summary

Ticket Type

Price

Quantity

Subtotal

Tax

Service Charge

Grand Total

Payment

Credit Card UI

Success Screen

Booking Confirmation

Booking ID

Download Ticket

QR Code

Email Confirmation UI

My Dashboard

Upcoming Bookings

Past Events

Cancelled Bookings

Payment History

Favorite Events

Profile

Change Password

Notifications

---

# Event Categories

Music

Concert

Business

Conference

Technology

Workshop

Festival

Sports

Education

Gaming

Art

Food

Charity

Startup

Networking

Fashion

Travel

Cultural

Health

Fitness

---

# Homepage Sections

Sticky Navbar

Hero Banner

Search Bar

Categories

Featured Events

Upcoming Events

Popular Organizers

Statistics

Testimonials

Partners

Newsletter

Footer

---

# Search Filters

Keyword

Location

Category

Date

Price Range

Available Seats

Ticket Type

Organizer

---

# Booking Flow

User selects event

↓

Select Ticket Type

↓

Quantity

↓

Booking Summary

↓

Payment

↓

Confirmation

↓

Ticket Generated

↓

Booking appears in Dashboard

↓

Organizer receives booking

↓

Admin sees booking

---

# Notifications

Booking Successful

Payment Successful

Event Reminder

Event Cancelled

New Event Approval

Organizer Approval

System Notification

---

# Dashboard Components

Sidebar

Top Navbar

Cards

Data Tables

Charts

Calendar

Notifications

Profile Dropdown

Breadcrumb

Search

Dark Mode Toggle

---

# Additional Features

Responsive Layout

Image Upload

Image Preview

Pagination

Sorting

Filtering

Loading Skeletons

Empty States

Error Pages

404 Page

403 Page

Animated Modals

Confirmation Dialogs

Toast Notifications

Reusable Components

---

# UI Components

Navbar

Footer

Sidebar

Hero Section

Cards

Buttons

Tables

Forms

Date Picker

Time Picker

Image Upload

Gallery Slider

Pricing Cards

Ticket Selector

Checkout Card

Payment Form

QR Ticket Card

Charts

Statistics Cards

Profile Card

Review Cards

FAQ Accordion

Newsletter

Testimonials

Modals

Breadcrumbs

Pagination

Search Bar

Filter Drawer

---

# Database Collections

Users

* id

* name

* email

* password

* role

* profileImage

Events

* id

* organizerId

* title

* category

* description

* venue

* location

* images

* ticketTypes

* dates

* facilities

* capacity

* status

Bookings

* id

* userId

* eventId

* organizerId

* ticketType

* quantity

* amount

* paymentStatus

* bookingStatus

Payments

* id

* bookingId

* amount

* transactionId

* paymentMethod

Reviews

Notifications

Categories

Coupons

---

# Pages

Landing Page

Login

Register

Forgot Password

Event Listing

Event Details

Checkout

Booking Success

Booking History

Favorites

Profile

Organizer Dashboard

Organizer Events

Create Event

Edit Event

Organizer Bookings

Revenue Analytics

Admin Dashboard

Manage Users

Manage Events

Manage Organizers

Bookings

Settings

404

403

---

# Demo Data

Generate at least:

* 20 realistic events

* 10 organizers

* 50 attendees

* Different ticket prices

* Multiple bookings

* Analytics data

* Beautiful event images (placeholder URLs)

---

# Code Quality

Use reusable React components.

Follow proper folder structure.

Use clean architecture.

Keep code modular.

Use responsive design.

Use modern React hooks.

Create reusable cards, forms, modals, tables, and layouts.

Use proper validation.

Include loading states and error handling.

Generate realistic dummy data so the application looks production-ready.

The final application should feel like a professional Eventbrite-style SaaS product suitable for demonstrating as a final-year university project.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/bd0fdb27-4e51-4d76-a746-69eeb581e3ea).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
