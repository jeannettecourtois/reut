🌍 RéUT - README
Welcome to the code repository for the RéUT platform! We're excited that you're curious about this initiative. Below you'll find a full overview of the project, its purpose, features, technical stack, and installation guide.

📑 Table of Contents
About RéUT

Authors & Contribution

Main Features

Use Case Diagram

Database Schemas

Technologies Used

Installation & Running

License

Contact

1. About RéUT


RéUT is a web platform designed to facilitate the internal management of UTC student associations. The goal is to centralize tools and features to help associations organize reservations, manage rooms and student requests, and improve visibility across activities.

The application is still in development, with a strong focus on improving the reservation calendar feature and offering an intuitive interface for students to request and book spaces.

![alt text](image.png)

2. Authors & Contribution


RéUT was initiated and developed as part of a student project at UTC.

Project contributor:

Jeannette (Solo development)

With support and guidance from:

Quentin BOYER

Eliot DEWULF

Stéphane BONNET (supervisor)

If you're a UTC student and wish to contribute, feel free to get in touch — your help is always welcome!

3. Main Features


Feature	Description	Status
User authentication (planned)	Users can log in via CAS/OAuth	In progress
Calendar display	View room availability via a calendar interface	In Progess
View reservations	See all current reservations	In Progress
Admin validation of reservations	Admin panel to accept/reject reservations	Planned
SweetAlert confirmations	Visual confirmation popups for user actions	To Do

4. Use Case Diagram


5. Database Schemas
![alt text](mcd.png)

6. Technologies Used
Backend: Laravel 10 (PHP 8.3)

Frontend: React 19 + Tailwind CSS

Calendar library: react-big-calendar

Date management: date-fns

Other tools: SweetAlert, Inertia.js

7. Installation & Running
Requirements:
PHP 8+

Composer

Node.js

MySQL

Steps:
# Clone repository
git clone [your_repo_url]
cd reut

# Install dependencies
composer install
npm install

# Run development servers
npm run dev       # Starts frontend + live reload
php artisan serve # Starts backend server at http://localhost:8000

# Migrate and seed database
php artisan migrate --seed
Make sure your .env file is correctly configured with DB credentials and app settings.

8. License
This project is open-source and distributed for non-commercial use only. For any use in production or distribution, please request prior permission from the author.

9. Contact
If you have questions, feedback or want to contribute, please contact:

📧 jeannette
Or reach out via the UTC student GitLab if applicable.
