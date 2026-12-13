package com.gopi.employee.model;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
@Document(collection = "employees")
public class Employee {
  @Id private String id;
  @NotBlank private String name;
  @Email @NotBlank private String email;
  private String department;
  private String designation;
  private String phone;
  private String status = "Active";
  public Employee() {}
  public String getId(){return id;} public void setId(String id){this.id=id;}
  public String getName(){return name;} public void setName(String name){this.name=name;}
  public String getEmail(){return email;} public void setEmail(String email){this.email=email;}
  public String getDepartment(){return department;} public void setDepartment(String department){this.department=department;}
  public String getDesignation(){return designation;} public void setDesignation(String designation){this.designation=designation;}
  public String getPhone(){return phone;} public void setPhone(String phone){this.phone=phone;}
  public String getStatus(){return status;} public void setStatus(String status){this.status=status;}
}
