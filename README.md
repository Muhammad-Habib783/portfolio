# Muhammad Habib | Personal Portfolio

\<p align="center">   \<img src="demo/portfolio-demo.jpg" alt="Muhammad Habib Portfolio Demo" width="100%"> \</p>

\<p align="center">   A modern, responsive personal portfolio website showcasing my skills, projects, education, experience, and certifications. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5">   \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3">   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript">   \<img src="[https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge](https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge)" alt="Responsive Design"> \</p>

---

## About The Project

This is my personal portfolio website, developed to present my academic background, technical skills, projects, and professional interests in a clean and interactive way.

As a BS Software Engineering student at Riphah International University, I created this portfolio to showcase my development journey, demonstrate my practical programming knowledge, and provide a platform where visitors can explore my work.

The website follows a modular structure, where different portfolio sections are maintained in separate HTML files. CSS is organized into individual files, making the project easier to understand, maintain, and extend.

## Features

- **Modern User Interface:** Clean and visually engaging portfolio design.
- **Responsive Layout:** Designed to provide a suitable experience across different screen sizes.
- **Light and Dark Mode:** Allows visitors to switch between light and dark themes.
- **Modular HTML Structure:** Each major portfolio section is maintained in a separate HTML file.
- **Dynamic Section Loading:** JavaScript fetches and loads individual HTML sections into the main page.
- **Interactive Navigation:** Navigation links highlight the currently viewed section.
- **Mobile Navigation Menu:** A toggleable navigation menu for smaller screens.
- **Scroll Reveal Animations:** Portfolio content appears with animations as visitors scroll.
- **Interactive Signature Effect:** A glowing light effect follows the cursor over the portfolio signature section.
- **Projects Showcase:** Displays selected academic and personal projects with their technologies.
- **Contact Form:** Allows visitors to prepare a message through their default email application.

## Technologies Used

| Technology   | Purpose                                             |
| ------------ | --------------------------------------------------- |
| HTML5        | Website structure and content                       |
| CSS3         | Styling, layouts, animations, and responsive design |
| JavaScript   | Interactivity and dynamic functionality             |
| Google Fonts | Typography and visual presentation                  |
| Devicon      | Technology icons                                    |
| VS Code      | Development environment                             |
| Git & GitHub | Version control and project hosting                 |

## Portfolio Sections

### 1. Home

Introduces me as a Software Engineering student and provides quick navigation to my projects and contact information.

### 2. About Me

Provides information about my academic background, interests, programming experience, languages, and personal strengths.

### 3. Skills

Showcases my technical skills and the programming languages, development tools, and technologies I have worked with.

### 4. Projects

Highlights selected academic and personal development projects, including:

- **EduSphere:** A school management web application with Admin, Student, and Teacher dashboards.
- **Mindful Campus:** A student mental wellness platform featuring mood tracking, breathing exercises, AI chat, journaling, and sleep tracking.
- **Hospital Resource Scheduling:** A hybrid Greedy and Graph Coloring algorithm for hospital resource scheduling.
- **School Management System:** A Java Swing desktop application with multiple dashboards and file handling.
- **Student Management System:** A C++ record management project using linked lists, stacks, queues, and AVL trees.

### 5. Education

Presents my academic background and educational journey.

### 6. Experience

Provides information about my practical experience and professional development.

### 7. Certifications

Showcases my completed certifications and learning achievements.

### 8. Contact

Provides my contact information and an interactive email-based contact form.

## Project Structure

```text
portfolio/
│
├── css/
│   ├── common.css
│   ├── home.css
│   ├── about.css
│   ├── skills.css
│   ├── projects.css
│   ├── education.css
│   ├── experience.css
│   ├── certifications.css
│   ├── contact.css
│   └── signature.css
│
├── js/
│   └── script.js
│
├── images/
│   └── profile.jpg
│
├── demo/
│   └── portfolio-demo.jpg
│
├── sections/
│   ├── home.html
│   ├── about.html
│   ├── skills.html
│   ├── projects.html
│   ├── education.html
│   ├── experience.html
│   ├── certifications.html
│   ├── contact.html
│   └── signature.html
│
├── index.html
└── README.md
```

## Getting Started

Follow these steps to run the portfolio locally.

### Prerequisites

- Visual Studio Code
- A modern web browser
- Live Server extension for Visual Studio Code

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Muhammad-Habib783/portfolio.git
```

**2. Navigate to the project directory**

```bash
cd portfolio
```

**3. Open the project in VS Code**

```bash
code .
```

**4. Run the website**

- Open `index.html` in Visual Studio Code.
- Right-click anywhere inside the file.
- Select **Open with Live Server**.
- Your portfolio will open in your default browser.

**Note:** Live Server is recommended because the website uses JavaScript `fetch()` to load its separate HTML section files. Opening `index.html` directly using the `file://` protocol may prevent these sections from loading.

## How It Works

The project uses a modular approach to organize the website.

**HTML Structure**

The `index.html` file provides the main layout, navigation bar, footer, and references to the separate portfolio sections.

**CSS Styling**

The `css/` directory contains individual stylesheets for different sections. The `common.css` file handles shared styling, while other files manage their respective sections.

**JavaScript Functionality**

The `js/script.js` file manages:

- Loading HTML sections dynamically using Fetch API.
- Switching between light and dark themes.
- Saving the selected theme using localStorage.
- Opening and closing the mobile navigation menu.
- Highlighting the active navigation link.
- Scroll-based reveal animations.
- Interactive signature glow effect.
- Contact form email functionality.

## Future Improvements

Some features that can be introduced in future versions include:

- React-based component architecture.
- Tailwind CSS for more scalable styling.
- Backend integration for contact form submissions.
- Improved project filtering and categorization.
- Additional interactive animations.
- Performance and accessibility improvements.

## Connect With Me

I am interested in software development, Full Stack development, problem-solving, and building practical software solutions.

\<p>   \<b>Email:\</b> habibsatti746\@gmail.com \</p>

\<p>   \<b>GitHub:\</b> \<a href="[https://github.com/Muhammad-Habib783](https://github.com/Muhammad-Habib783)">Muhammad-Habib783\</a> \</p>

\<p>   \<b>LinkedIn:\</b> \<a href="[https://linkedin.com/in/muhammad-habib-77729739a/](https://linkedin.com/in/muhammad-habib-77729739a/)">Muhammad Habib\</a> \</p>

\<p>   \<b>Location:\</b> Islamabad, Pakistan \</p>

---

\<p align="center">   Designed and developed with HTML, CSS, and JavaScript. \</p>

\<p align="center">   © 2026 Muhammad Habib. All Rights Reserved. \</p>
