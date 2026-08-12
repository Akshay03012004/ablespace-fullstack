import { Controller, Get, Post, Body } from '@nestjs/common';
import { StudentsService, Student, CreateStudentDto } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getAllStudents(): Student[] {
    return this.studentsService.findAll();
  }

  @Post()
  addStudent(@Body() studentData: CreateStudentDto): Student {
    return this.studentsService.create(studentData);
  }
}