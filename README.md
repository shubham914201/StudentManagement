# StudentManagement
Student Management project

A full-stack web application developed using **Java, Spring Boot, React.js, Spring Data JPA, Hibernate, and MySQL**.

The application allows users to manage student records through a RESTful API and an interactive React frontend.

## Project Overview

The Student Management System is designed to perform CRUD (Create, Read, Update, and Delete) operations on student records.

The project demonstrates frontend and backend integration, REST API development, database connectivity, dependency injection, and layered architecture.

## Features

- Add a new student
- Retrieve all student records
- Update existing student details through REST API
- Delete student records through REST API
- Email validation in the backend
- Automatic ID generation
- Persistent database storage
- Frontend and backend communication using Fetch API
- Cross-Origin Resource Sharing (CORS) configuration

## Tech Stack

### Backend

- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- Jakarta Persistence
- RESTful Web Services
- Maven

### Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Fetch API

### Database

- MySQL

### Development Tools

- IntelliJ IDEA / Eclipse
- Postman
- Git
- GitHub
- VS Code
- MySQL Workbench

## Project Architecture

The backend follows a layered architecture.

```text
React Frontend
      |
      | HTTP Requests (JSON)
      v
Controller Layer
      |
      v
Service Layer
      |
      v
Repository Layer
      |
      v
Hibernate / JPA
      |
      v
MySQL Database
```

### Layer Responsibilities

| Layer | Responsibility |
|-------|----------------|
| Controller | Handles HTTP requests and responses |
| Service | Implements business logic and validation |
| Repository | Performs database operations |
| Entity | Represents the student database table |
| Frontend | Provides the user interface |

## Project Structure

```text
StudentManagement/
│
├── Backend/
│   └── student/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── com/example/student/
│       │       │       ├── controller/
│       │       │       │   └── StudentController.java
│       │       │       ├── entity/
│       │       │       │   └── Student.java
│       │       │       ├── repository/
│       │       │       │   └── StudentRepository.java
│       │       │       ├── service/
│       │       │       │   └── StudentService.java
│       │       │       └── StudentApplication.java
│       │       │
│       │       └── resources/
│       │           └── application.properties
│       │
│       └── pom.xml
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Database Structure

### Student Table

| Column | Data Type | Description |
|--------|-----------|-------------|
| id | BIGINT | Primary Key, Auto Increment |
| name | VARCHAR | Student Name |
| email | VARCHAR | Student Email |
| course | VARCHAR | Student Course |

### Sample Database Records

| ID | Name | Email | Course |
|----|------|-------|--------|
| 1 | Rahul | rahul@example.com | Java |
| 2 | Priya | priya@example.com | React |
| 3 | Amit | amit@example.com | Spring Boot |

## REST API Endpoints

Base URL:

```text
http://localhost:8080/api/students
```

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete a student |

## API Request and Response Examples

### 1. Add Student

**Method:** POST

**Endpoint:**

```text
/api/students
```

**Request Body:**

```json
{
    "name": "Rahul",
    "email": "rahul@example.com",
    "course": "Java Full Stack"
}
```

**Response:**

```json
{
    "id": 1,
    "name": "Rahul",
    "email": "rahul@example.com",
    "course": "Java Full Stack"
}
```

### 2. Get All Students

**Method:** GET

**Endpoint:**

```text
/api/students
```

**Response:**

```json
[
    {
        "id": 1,
        "name": "Rahul",
        "email": "rahul@example.com",
        "course": "Java Full Stack"
    },
    {
        "id": 2,
        "name": "Priya",
        "email": "priya@example.com",
        "course": "React"
    }
]
```

### 3. Update Student

**Method:** PUT

**Endpoint:**

```text
/api/students/1
```

**Request Body:**

```json
{
    "name": "Rahul",
    "email": "rahul@example.com",
    "course": "Spring Boot"
}
```

**Response:**

```json
{
    "id": 1,
    "name": "Rahul",
    "email": "rahul@example.com",
    "course": "Spring Boot"
}
```

### 4. Delete Student

**Method:** DELETE

**Endpoint:**

```text
/api/students/1
```

Deletes the student record associated with the given ID.

## Spring Boot Annotations Used

| Annotation | Purpose |
|------------|---------|
| `@RestController` | Creates REST API controllers |
| `@RequestMapping` | Defines the base URL |
| `@GetMapping` | Handles GET requests |
| `@PostMapping` | Handles POST requests |
| `@PutMapping` | Handles PUT requests |
| `@DeleteMapping` | Handles DELETE requests |
| `@RequestBody` | Converts JSON into a Java object |
| `@PathVariable` | Extracts values from URL paths |
| `@CrossOrigin` | Allows cross-origin requests |
| `@Entity` | Defines a JPA entity |
| `@Table` | Maps an entity to a database table |
| `@Id` | Defines the primary key |
| `@GeneratedValue` | Generates primary key values |
| `@Service` | Defines the service layer |

## React Frontend

The frontend provides a simple user interface for adding and viewing student records.

### React Concepts Used

- Functional Components
- useState Hook
- Controlled Components
- Form Handling
- Event Handling
- Fetch API
- Promise Handling
- JSON Conversion
- Conditional Form Validation
- List Rendering using map()
- State Management

### Current Frontend Functionality

- Student registration form
- Name, email, and course input fields
- Add Student button
- View Students button
- Student list display
- Form reset after successful submission
- Refresh student list after adding a student

## Frontend and Backend Integration

The React application communicates with the Spring Boot backend using the Fetch API.

```javascript
fetch("http://localhost:8080/api/students", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));
```

### CORS Configuration

Cross-Origin Resource Sharing (CORS) is configured to allow communication between the React frontend and Spring Boot backend.

```java
@CrossOrigin(origins = "http://localhost:5173")
```

## Prerequisites

Make sure the following software is installed before running the project:

- Java JDK 17 or above, compatible with the Spring Boot version
- Maven
- Node.js and npm, compatible with the Vite version
- MySQL Server
- Git
- Postman (optional)

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/StudentManagement.git
```

```bash
cd StudentManagement
```

### Step 2: Create the MySQL Database

Open MySQL Workbench or the MySQL command line and execute:

```sql
CREATE DATABASE student_db;
```

### Step 3: Configure the Backend

Open the following file:

```text
Backend/student/src/main/resources/application.properties
```

Add the database configuration:

```properties
spring.application.name=StudentManagement

spring.datasource.url=jdbc:mysql://localhost:3306/student_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

Replace `YOUR_PASSWORD` with your local MySQL password.

**Note:** Do not upload your actual database password to GitHub.

### Step 4: Run the Spring Boot Backend

Navigate to the backend directory:

```bash
cd Backend/student
```

Install dependencies and build the project:

```bash
mvn clean install
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

### Step 5: Run the React Frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## Testing with Postman

The REST APIs can be tested independently using Postman.

| Test Case | Method | Expected Result |
|-----------|--------|-----------------|
| Add valid student | POST | Student saved |
| Get students | GET | List of students |
| Update student | PUT | Updated student |
| Delete student | DELETE | Student deleted |
| Invalid email | POST | Validation exception |

For POST and PUT requests, select:

```text
Body → raw → JSON
```

Set the Content-Type header to:

```text
application/json
```

## Concepts Implemented

- Object-Oriented Programming (OOP)
- Dependency Injection (DI)
- Inversion of Control (IoC)
- Layered Architecture
- REST API Development
- CRUD Operations
- Object-Relational Mapping (ORM)
- JPA and Hibernate
- Database Connectivity
- JSON Serialization and Deserialization
- React State Management
- Asynchronous JavaScript
- Client-Server Architecture
- Frontend and Backend Integration

## Future Enhancements

- Add Edit and Delete buttons in the React frontend
- Implement GET API for retrieving a single student
- Add search functionality
- Implement pagination and sorting
- Add global exception handling
- Implement Bean Validation
- Add Spring Security and JWT authentication
- Improve the user interface
- Implement role-based authorization
- Deploy the application to the cloud
- Add Docker support

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Push your branch.
6. Create a Pull Request.

## License

This project is developed for educational and learning purposes.

## Author

**Shubham Kumar**

Java Full Stack Developer

- GitHub: [shubham914201](https://github.com/shubham914201)
- LinkedIn: [Shubham Kumar](https://www.linkedin.com/in/shubham914201/)

---

⭐ If you found this project helpful, consider giving it a star!
