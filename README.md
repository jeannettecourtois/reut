# ![logo](https://gitlab.utc.fr/uploads/-/system/project/avatar/14819/logo.png?width=24) RéUT - Room Management for UTC

## 📃 Table of Contents

* [💬 Introduction](#💬-introduction)
* [✨ Features](#✨-features)
* [🖋️ Authors & Contribution](#🖋️-authors--contribution)
* [🔧 Setup](#🔧-setup)

  * [⚙️ Backend](#⚙️-backend)
  * [🗃️ Database](#🗃️-database)
  * [🖥️ Frontend](#🖥️-frontend)
* [📂 Use Case Diagram](#📂-use-case-diagram)
* [🖁️ Database Schema](#🖁️-database-schema)
* [🔑 OAuth Setup](#🔑-oauth-setup)
* [⚖️ License](#⚖️-license)
* [📧 Contact](#📧-contact)

## 💬 Introduction

**RéUT** is a web platform developed at [UTC](https://www.utc.fr/) to simplify and centralize room booking and management for student associations. The tool supports both individual students and student clubs, providing a seamless experience to check availability, book rooms, and manage bookings through a responsive, intuitive interface.

The platform is actively developed as part of a student initiative in collaboration with the SiMDE and the BDE.

![alt text](image.png)

## ✨ Features

* OAuth 2.0 login through the UTC auth portal
* Reservation system for different types of users (student, asso member, president, BDE)
* Admin panel for room and request management
* Role-based permissions (associations, BDE, SiMDE)
* Mobile-friendly responsive UI
* Dark/light mode switch (planned)
* Notification system (planned)

## 🖋️ Authors & Contribution

**Main Developer:** Jeannette (PR project @ UTC)

**Support & Guidance:**

* Quentin BOYER
* Eliot DEWULF
* Stéphane BONNET (supervisor)

Interested in contributing? Contact us via email or GitLab!

## 🔧 Setup

### Gitlab 

1. Want to quit the Vim wiew: write ":wq" in terminal (write + quit)

### Inertia 

1. Shared data 

Inertia's server-side adapters all provide a method of making shared data available for every request. This is typically done outside of your controllers. Shared data will be automatically merged with the page props provided in your controller.

For more information visit : https://inertiajs.com/shared-data 


### ⚙️ Backend

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```
If MYSQL shutdown unexpectedly in XAMPP:

1) Go to services, for windows users, and right click the MySQL file and stop the service, then open XAMPP and start MySQL.
2) Watch the following video to solve the problem: https://www.youtube.com/watch?v=6iLue3EFBWU 

### 🗃️ Database

* Main command in Laravel :

- Generating migrations: 

```bash 
php artisan make:migration create_name_table
```

- Generating models: 

```bash 
php artisan make:model <ModelName>
```

- Generating controllers: 

```bash 
php artisan make:controller NameController
```

* Configure DB credentials in `.env`
* Create the schema:

```bash
php artisan migrate --seed
```

* To solve errors go to: storage/logs/laravel.log

* If needed:

```bash
php artisan migrate:fresh && php artisan db:seed
```

* New command for rooms insertion:

```bash 
php artisan app:refresh-rooms
```

- How to create your own command? Check the following tutorial: https://www.youtube.com/watch?v=Cf_bH-yy50I&t=247s

Link to database with phpMyAdmin:

- http://localhost/phpmyadmin 

Useful links for PHP: 

- https://tighten.com/insights/10-efficient-and-fun-ways-to-seed-your-database/ 

### 🖥️ Frontend

```bash
npm install
npm run dev
```

1. We use the 3rd version of tailwindcss for this project: 3.4.17. 

2. Other tools: 

- Sweetalert2

## 📂 Use Case Diagram

![alt text](usecase.png)


| ID  | Name                                 | Actor(s)                                      | Description                                                                                                                             | Preconditions                                          | Postconditions                            |
| --- | ------------------------------------ | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ----------------------------------------- |
| UC0 | Log into the PAE site                | All UTC students                              | First step before accessing the RéUT platform.                                                                                          | Be a UTC student                                       | Access to various services including RéUT |
| UC1 | Access the RéUT platform             | All UTC students                              | Access to the platform is handled via OAuth.                                                                                            | Log into the PDA site and click on “Services” → “RéUT” | The user can now make room reservations   |
| UC2 | Book a room (non-association member) | UTC student not part of an association        | Any student can book a music or dance room, up to 3h per week, for personal use.                                                        | Be on the RéUT platform                                | The student has a reserved room           |
| UC3 | Book a room (association member)     | UTC student who is a member of an association | Members can reserve meeting rooms (Réu 1, Réu 2, PSEC, PVDC, PTE, PAE) or the Art room (only between 9am–6:30pm) for their association. | Be on the RéUT platform                                | The association has a reserved room       |
| UC4 | Book a room (association president)  | Association president                         | Can reserve music or dance rooms.                                                                                                       | Be on the RéUT platform                                | Room successfully reserved                |
|     |                                      |                                               | **Limit:** Cannot book more than 2 weeks in advance.                                                                                    |                                                        |                                           |
| UC5 | Book a room (BDE or Pôles)           | BDE and Pôles                                 | Can reserve any room without restrictions. Can also reserve recurring slots (daily, weekly, bi-monthly) over a full semester.           | Be on the RéUT platform                                | Room successfully reserved                |
| UC6 | Edit or cancel a reservation         | Association members                           | They can update or delete upcoming reservations.                                                                                        | Be on the RéUT platform                                | Reservation modified or deleted           |
| UC7 | Allow shared reservation             | Association members                           | When booking a dance or art room, a checkbox lets them allow other users to also reserve that room during the same slot.                | Be on the RéUT platform and have a valid booking       | Room is open to shared reservation        |
| UC8 | CRUD reservations (admin-level)      | PAE/BDE presidents and local managers/teams   | They can create, read, update, and delete any reservation (music/dance or meeting rooms) depending on their organization.               | Be on the RéUT platform                                | CRUD changes applied                      |
| UC9 | Access the admin panel               | PAE/BDE presidents and local managers/teams   | Can rename or delete rooms that are no longer in use (e.g., change of function or removal).                                             | Log into the PDA site                                  | Room database updated                     |



## 🖁️ Database Schema



- Link to your database: http://localhost/phpmyadmin

- If you have an "Unknown error 1877" from storage engine InnoDB, follow the bellow steps: 
Step 1. Go to Xampp control Panel and click on 'Config' available next to Mysql.
Step 2. Click on 'my.ini'
Step 3. Search for 'innodb_buffer_pool_size' and increase size from 16M to 256M
Step 4. Search for 'innodb_log_file_size' and increase size from 5M to 128M
Step 5. Restart Xampp


## 🔑 OAuth Setup

To enable OAuth login:

1. Create your app at [https://auth.assos.utc.fr/admin](https://auth.assos.utc.fr/admin)
2. Get your `client_id`, `client_secret`, and set redirect URI: `http://localhost:8000/auth/callback`
3. Add to `.env`:

```env
OAUTH_CLIENT_ID=...
OAUTH_CLIENT_SECRET=...
OAUTH_REDIRECT_URI=http://127.0.0.1:8000/auth/callback
```

4. Update `config/services.php` accordingly
5. Routes:

```php
Route::get('/auth/login', [AuthController::class, 'login'])->name('login');
Route::get('/auth/callback', [AuthController::class, 'callback']);
Route::post('/auth/logout', [AuthController::class, 'logout'])->name('logout');
```

6. Test it at `http://localhost:8000/auth/login`

7. Logout by going to the following page: https://auth.assos.utc.fr/logout

## ⚖️ License

This project is distributed under the [Creative Commons Attribution-NonCommercial 4.0](https://creativecommons.org/licenses/by-nc/4.0/) license.

## 📧 Contact

Questions or feedback? Email **jeannette** or reach out via GitLab
(jeannette.garea.c@gmail.com).

