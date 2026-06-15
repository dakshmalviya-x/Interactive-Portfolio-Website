# Interactive Portfolio Website

## Project Overview

This project is an Interactive Portfolio Website developed using HTML, CSS, and JavaScript. The website showcases personal information, skills, and contact details while demonstrating JavaScript concepts such as DOM manipulation, event handling, form validation, and Local Storage.

---

## Features

- Dark/Light Mode Toggle
- Show/Hide About Section
- Contact Form Validation
- Local Storage Support
- Dynamic Content Updates
- Event Listeners
- Reusable JavaScript Functions

---

## Technologies Used

- HTML5
- CSS3
- JavaScript

---

## Folder Structure

```
Portfolio-Website/

│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── images/
      └── profile.jpg
```

---

## Setup Instructions

### Clone Repository

```bash
git clone <repository-link>
```

### Open Project Folder

```
Portfolio-Website/
```

### Add Profile Picture

Place your profile picture inside:

```
images/profile.jpg
```

### Run Project

Open:

```
index.html
```

using any web browser.

---

## JavaScript Features Implemented

### Dark Mode Toggle

Changes website theme and stores preference using Local Storage.

### Show/Hide About Section

Uses DOM manipulation to display or hide content.

### Form Validation

Validates:

- Name field
- Email address
- Message length

Displays appropriate error and success messages.

---

## Functions Used

```javascript
toggleDarkMode()
toggleAbout()
showError()
showSuccess()
validateForm()
```

---

## Browser APIs Used

- DOM API
- Event Listeners
- Local Storage API

---

## Testing

| Test Case | Expected Result | Status |
|------------|----------------|---------|
| Empty Name | Error Message | PASS |
| Invalid Email | Validation Error | PASS |
| Short Message | Validation Error | PASS |
| Valid Form | Success Message | PASS |
| Dark Mode Toggle | Theme Changes | PASS |
| Refresh Page | Theme Saved | PASS |

---

## Author

Daksh Malviya

Web Developer | CSE Student