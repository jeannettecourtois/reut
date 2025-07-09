🌍 RéUT - README

Welcome to the code repository for the RéUT platform! We're excited that you're curious about this initiative. Below you'll find a full overview of the project, its purpose, features, technical stack, and installation guide.

📑 Table of Contents

About RéUT

Authors & Contribution

Main Features

Use Case Diagram

Database Schemas

Technologies Used

OAuth 2.0 Client Library

Installation & Running

License

Contact

# About RéUT


RéUT is a web platform designed to facilitate the internal management of UTC student associations. The goal is to centralize tools and features to help associations organize reservations, manage rooms and student requests, and improve visibility across activities.

The application is still in development, with a strong focus on improving the reservation calendar feature and offering an intuitive interface for students to request and book spaces.

![alt text](image.png)

# Authors & Contribution


RéUT was initiated and developed as part of a student project at UTC.

Project contributor:

Jeannette (Solo development)

With support and guidance from:

Quentin BOYER

Eliot DEWULF

Stéphane BONNET (supervisor)

If you're a UTC student and wish to contribute, feel free to get in touch — your help is always welcome!

# Main Features


Feature	Description	Status
User authentication (planned)	Users can log in via CAS/OAuth	(In progress)

Calendar display	View room availability via a calendar interface	(In Progess)

View reservations	See all current reservations	(In Progress)

Admin validation of reservations	Admin panel to accept/reject reservations	(Planned)

SweetAlert confirmations	Visual confirmation popups for user actions	(To Do)

# Use Case Diagram

| ID  | Name                                       | Actor(s)                                | Description                                                                                                                            | Preconditions                                    | Postconditions                            |
| --- | ------------------------------------------ | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ----------------------------------------- |
| UC0 | Log into the PDA website                   | All UTC students                        | First step before accessing the RéUT platform.                                                                                         | Must be a UTC student                            | Access to various services including RéUT |
| UC1 | Access the RéUT platform                   | All UTC students                        | Access is granted via OAuth.                                                                                                           | Log into the PDA site, click “Services” → “RéUT” | Students can now reserve rooms            |
| UC2 | Book a room (non-association student)      | UTC student, not in an association      | Any UTC student can reserve a music or dance room for personal use, up to 3 hours per week.                                            | Must be on the RéUT site                         | Student has a reserved room               |
| UC3 | Book a room (association member)           | UTC student, member of an association   | Association members can reserve MDE meeting rooms or the art room (art room bookings only from 9:00 to 18:30).                         | Must be on the RéUT site                         | Association has a reserved room           |
| UC4 | Book a room (association president)        | Association president                   | Can book music/dance rooms. Limitation: cannot reserve meeting/music/dance rooms more than 2 weeks in advance.                         | Must be on the RéUT site                         | President has a reserved room             |
| UC5 | Book a room (BDE and Poles)                | BDE and Poles                           | Can book without limits and up to 2 weeks in advance. They may also create recurring bookings (daily, weekly, bi-weekly).              | Must be on the RéUT site                         | Room reserved for BDE or Poles            |
| UC6 | Modify or delete a reservation             | Association members                     | Can modify or delete reservations for their association’s rooms.                                                                       | Must be on the RéUT site                         | Reservation modified or deleted           |
| UC7 | Allow others to also reserve the same room | Association member                      | Member booking an art or dance room may check an option to allow others to also book that room in the same time slot.                  | On RéUT, and booking an art or dance room        | Slot may be shared by others              |
| UC8 | CRUD actions on reservations               | PAE president & local reps, BDE leaders | PAE president and local reps can manage music/dance room reservations. BDE president and local teams can manage MDE room reservations. | Must be on the RéUT site                         | Modifications made                        |
| UC9 | Access the admin interface                 | PAE president & local reps, BDE leaders | Can update or delete rooms if names/functions change (e.g., no longer a meeting room).                                                 | Must log into PDA with admin access              | Admin changes applied                     |


![alt text](usecase.png)

# Database Schemas
![alt text](mcd.png)


# OAuth 2.0 Client Library


![alt text](<Oauth UTC.png>)


# Technologies Used
Backend: Laravel 10 (PHP 8.3)

Frontend: React 19 + Tailwind CSS

Calendar library: react-big-calendar

Date management: date-fns

Other tools: SweetAlert, Inertia.js, 

# Installation & Running
Requirements:
PHP 8+

Composer

Node.js

MySQL

Steps:

git clone [your_repo_url]
cd reut


composer install
npm install


npm run dev       # Starts frontend + live reload
php artisan serve # Starts backend server at http://127.0.0.1:8000. 

php artisan migrate --seed
Make sure your .env file is correctly configured with DB credentials and app settings.

# License
This project is open-source and distributed for non-commercial use only. For any use in production or distribution, please request prior permission from the author.

# Contact
If you have questions, feedback or want to contribute, please contact:

📧 jeannette
Or reach out via the UTC student GitLab if applicable.
