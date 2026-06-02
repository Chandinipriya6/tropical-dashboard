# Tropical Dashboard

A responsive ReactJS dashboard application built as part of the NxtWave React Assessment.

## Overview

The Tropical Dashboard allows users to explore destinations fetched dynamically from an API, search destinations, view featured locations, explore student discounts, and submit booking requests through an interactive form.

---

## Features

### Header & Navigation

* Home
* About
* Schedule
* Membership
* Pricing
* Explore CTA Button

### Featured Section

* Featured Destination Banner
* Description Section
* "See More" CTA Button

### Dynamic Destinations

* Fetches destination data from API
* Displays:

  * Image
  * Name
  * Location
  * Rating
  * Badge/Tag
* Dynamic search functionality
* Displays "No such destination" when no matching destination is found

### Promotions & Discounts

* Student Discount Section
* Booking Offer CTA Button

### Booking Form

* Name
* Email
* Date
* Destination
* Mock Booking Submission

### Additional Enhancements

* Loading State
* Error Handling
* Statistics Section
* Success Booking Message
* Responsive Design
* Hover Effects & Modern UI

---

## Technologies Used

* ReactJS
* JavaScript (ES6+)
* HTML5
* CSS3
* React Hooks

  * useState
  * useEffect
* Fetch API
* Vite

---

## Project Structure

src

├── components

│ ├── Navbar.jsx

│ ├── Hero.jsx

│ ├── Featured.jsx

│ ├── DestinationList.jsx

│ ├── DestinationCard.jsx

│ ├── SearchBar.jsx

│ ├── Stats.jsx

│ ├── Discount.jsx

│ ├── BookingForm.jsx

│ └── Footer.jsx

│

├── App.jsx

├── App.css

├── index.css

└── main.jsx

---

## API Used

Destination Data API:

https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/19e5009c-c751-4324-a3fe-3a29d46587f2_destinationData.json

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Chandinipriya6/tropical-dashboard.git
```

Navigate to the project:

```bash
cd tropical-dashboard
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

---

## Responsive Design

The application is fully responsive and optimized for:

* Mobile Devices
* Tablets
* Desktop Screens

Implemented using CSS Flexbox, Grid, and Media Queries.

---

## Learning Outcomes

This project demonstrates:

* React Functional Components
* React Hooks
* API Integration
* State Management
* Conditional Rendering
* Search Functionality
* Responsive Web Design
* Form Handling
* Component Reusability

---

## Author

Chandini Pasagada

GitHub:
https://github.com/Chandinipriya6

Deploy:
https://tropical-dashboard-one.vercel.app
