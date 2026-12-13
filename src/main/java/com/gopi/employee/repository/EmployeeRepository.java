package com.gopi.employee.repository;
import com.gopi.employee.model.Employee;
import org.springframework.data.mongodb.repository.MongoRepository;
public interface EmployeeRepository extends MongoRepository<Employee, String> {
  boolean existsByEmail(String email);
}
