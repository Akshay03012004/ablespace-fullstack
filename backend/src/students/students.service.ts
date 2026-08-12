import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export class Student {
  id!: string;
  fullName!: string;
  lastName!: string;
  iepDue!: string;
  evalDue!: string;
  collaborators!: string[];
  serviceTime!: string;
  school!: string;
}

export class CreateStudentDto {
  fullName!: string;
  lastName!: string;
  iepDue!: string;
  evalDue!: string;
  collaborators!: string[];
  serviceTime!: string;
  school!: string;
}

@Injectable()
export class StudentsService {
  private filePath = path.join(process.cwd(), 'students.json');

  private defaultStudents: Student[] = [
    {
      id: '1',
      fullName: 'Demo Student1',
      lastName: 'Student1',
      iepDue: '11/06/2024',
      evalDue: '03/25/2020',
      collaborators: ['A', 'B'],
      serviceTime: 'OT - 30mins/Wk',
      school: 'Demo School 1',
    },
    {
      id: '2',
      fullName: 'Demo Student2',
      lastName: 'Student2',
      iepDue: '03/02/2020',
      evalDue: '02/26/2020',
      collaborators: ['J', 'S'],
      serviceTime: 'OT - 30mins/Wk',
      school: 'Demo School 2',
    },
    {
      id: '3',
      fullName: 'Max Planck',
      lastName: 'Planck',
      iepDue: '09/06/2024',
      evalDue: '-',
      collaborators: ['M'],
      serviceTime: '30 Mins/Week',
      school: 'Demo School 1',
    },
    {
      id: '4',
      fullName: 'Albert Einstein',
      lastName: 'Einstein',
      iepDue: '05/19/2024',
      evalDue: '-',
      collaborators: ['A', 'E'],
      serviceTime: '0',
      school: 'Demo School 2',
    },
    {
      id: '5',
      fullName: 'Tim Berners',
      lastName: 'Berners',
      iepDue: '09/19/2024',
      evalDue: '-',
      collaborators: ['T'],
      serviceTime: '0',
      school: 'Demo School 1',
    },
  ];

  constructor() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(
        this.filePath,
        JSON.stringify(this.defaultStudents, null, 2),
      );
    }
  }

  private readData(): Student[] {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch {
      return this.defaultStudents;
    }
  }

  private writeData(students: Student[]) {
    fs.writeFileSync(this.filePath, JSON.stringify(students, null, 2));
  }

  findAll(): Student[] {
    return this.readData();
  }

  create(studentData: CreateStudentDto): Student {
    const students = this.readData();
    const newStudent: Student = {
      id: Date.now().toString(),
      ...studentData,
    };
    students.push(newStudent);
    this.writeData(students);
    return newStudent;
  }
}