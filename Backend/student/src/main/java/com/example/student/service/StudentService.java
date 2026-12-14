package com.example.student.service;

import com.example.student.entity.Student;
import com.example.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

@Service
    public class StudentService {

        private final StudentRepository repository;

        public StudentService(StudentRepository repository) {
            this.repository = repository;
        }

        public Student addStudent(Student student) {

            if (student.getEmail() == null ||
                    !student.getEmail().contains("@")) {
                throw new IllegalArgumentException("Invalid email");
            }

            return repository.save(student);
        }
    }
