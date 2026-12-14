package com.example.student.controller;

import com.example.student.entity.Student;
import com.example.student.repository.StudentRepository;

import com.example.student.service.StudentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentRepository repository;
    private final StudentService studentservice;

    public StudentController(StudentRepository repository, StudentService studentservice) {
        this.repository = repository;
        this.studentservice = studentservice;
    }

    // GET: All students
    @GetMapping
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // POST: Add student
    @PostMapping
    public Student addStud(@RequestBody Student student) {
        return studentservice.addStudent(student);
    }

    // PUT: Update student
    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Long id,
                                 @RequestBody Student student) {

        Student existing = repository.findById(id).orElseThrow();

        existing.setName(student.getName());
        existing.setEmail(student.getEmail());
        existing.setCourse(student.getCourse());

        return repository.save(existing);
    }

    // DELETE: Delete student
    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Long id) {
        repository.deleteById(id);
    }
}