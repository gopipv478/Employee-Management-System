package com.gopi.employee.controller;
import com.gopi.employee.model.Employee;
import com.gopi.employee.repository.EmployeeRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
  private final EmployeeRepository repository;
  public EmployeeController(EmployeeRepository repository){this.repository=repository;}
  @GetMapping public List<Employee> all(){return repository.findAll();}
  @PostMapping public Employee create(@Valid @RequestBody Employee employee){
    if(repository.existsByEmail(employee.getEmail())) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already exists");
    employee.setId(null); return repository.save(employee);
  }
  @PutMapping("/{id}") public Employee update(@PathVariable String id,@Valid @RequestBody Employee input){
    Employee old=repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));
    old.setName(input.getName()); old.setEmail(input.getEmail()); old.setDepartment(input.getDepartment());
    old.setDesignation(input.getDesignation()); old.setPhone(input.getPhone()); old.setStatus(input.getStatus());
    return repository.save(old);
  }
  @DeleteMapping("/{id}") public void delete(@PathVariable String id){
    if(!repository.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    repository.deleteById(id);
  }
}
