> # **EventHive – Event & Ticket Booking API**

**A backend API for managing events, booking tickets, and handling user accounts. Built with Node.js, Express.js, TypeScript, and PostgreSQL.**

> # **Project Overview**

**EventHive is a platform where people can find events, book tickets, and manage their bookings. It makes event and ticket management easier for both attendees and organizers.**


 > ## **Roles and Permissions**

***Users can create an account as an Attendee or an Organizer.***

> ## 1. **Attendee**

<u>Attendees can:</u>
- View all public events.
- Search for events by title or description.
- See full event details, including date, time, location, and ticket price.
- Check how many seats are still available.
- Book tickets for upcoming events.
- View their booking history.
- Cancel their own bookings.

> ## 2. **Organizer**

- Organizers can use all the features available to attendees, but they cannot book tickets for their own events.
<u>They can also:</u> 
- Create new events.
- Update their own event details.
- Delete their own events.
- Manage their events and ticket information.

> ## **Booking & Seat Management**

**EventHive keeps track of the total seats and available seats for every event. When someone books tickets, the available seats are reduced automatically. If a booking is cancelled, those seats are added back. The system also calculates the total ticket price based on the number of tickets booked.**

> ## **Security**

**EventHive uses JWT (JSON Web Token) to handle user login and protect private routes. User passwords are hashed with bcrypt before being saved in the database to keep them safe.**


> ## Key Features

- **User Registration & Login:** ***Users can create a new account by providing their basic information. Registered users can log in securely using their email and password. The system uses JWT (JSON Web Token) to verify logged-in users.***

- **Role-Based Access Control:** ***The platform supports two types of users: Attendees and Organizers. Each role has different permissions, so users can only access the features allowed for their role.***

- **Event Management:** ***Organizers can create new events by adding details such as the event title, description, category, date, location, total seats, and ticket price. They can also update or delete their own events whenever needed.***

- **Browse All Events:** ***Users can explore all available events without logging in. They can view different events and find something interesting to attend.***

- **Event Search:** ***Users can search for events by entering a title or description. The search works with partial words and is not case-sensitive, making it easier to find the right event.***

- **Event Details:** ***Users can view complete information about an event, including its title, description, category, date, location, ticket price, available seats, and organizer information.***

- **Ticket Booking:** ***Logged-in Attendees can book tickets for upcoming events. Before confirming a booking, the system checks whether the event is still available and has enough seats for the requested number of tickets.***

- **Booking History:** ***Logged-in users can view their booking history. Each booking includes important information such as the event details, number of tickets, total price, and booking status.***

- **Ticket Cancellation:** ***Users can cancel their own bookings. The system checks the booking before processing the cancellation and updates its status accordingly.***

- **Automatic Seat Management:** ***Available seats are updated automatically whenever tickets are booked or cancelled. This helps keep the seat information accurate and prevents users from booking more tickets than available.***

- **Automatic Price Calculation:** ***The system calculates the total booking price automatically by multiplying the event's ticket price by the number of tickets booked.***

- **Event Ownership:** ***Organizers can only manage events they have created. Other organizers cannot update or delete someone else's events.***

- **Input Validation:** ***The application checks user input before processing requests. It helps prevent invalid data, missing information, and incorrect values from being saved in the database.***

- **Error Handling:** ***The application uses a centralized error-handling system to manage different types of errors. It returns clear and consistent error messages so users can understand what went wrong.***

- **Protected Routes:** ***Private routes require a valid JWT token. The system also checks user roles and permissions before allowing access to protected features.***

- **Database Management:** ***The application uses PostgreSQL to store and manage user, event, and booking information. Related data is connected through database relationships to keep information organized and consistent.***

> ## ** Tech Stack**

***This project is built with the following technologies:***
- Runtime: Node.js
- Backend Framework: Express.js 5
- Programming Language: TypeScript
- Database: PostgreSQL
- Authentication & Password Security: JWT and bcrypt
- Architecture: Modular and Layered Architecture
- Database Queries: Parameterized Raw SQL

> ## My B8_A2_Assignment Video Presentation

[Watch B8_A2_Assignment Video](https://drive.google.com/drive/u/1/folders/17j4fXTXYGdIOv5MDly93JzTscDzQpzK4)