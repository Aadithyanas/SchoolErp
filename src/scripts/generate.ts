import { faker } from '@faker-js/faker';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const SCHOOL_ID = 'school_01';

const generateSchools = () => {
  return [
    {
      id: SCHOOL_ID,
      name: 'Global Excellence Academy',
      logo: 'https://ui-avatars.com/api/?name=GE&background=random',
      address: faker.location.streetAddress() + ', ' + faker.location.city(),
      phone: faker.phone.number(),
      email: faker.internet.email(),
      academicYear: '2025-2026',
      theme: 'system'
    }
  ];
};

const generateClassesAndSections = () => {
  const classes: any[] = [];
  const sections: any[] = [];
  const classNames = ['LKG', 'UKG', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  
  classNames.forEach((name, i) => {
    const classId = `class_${i + 1}`;
    classes.push({ id: classId, name, schoolId: SCHOOL_ID });
    
    ['A', 'B', 'C', 'D'].forEach((secName, j) => {
      sections.push({
        id: `${classId}_sec_${j}`,
        name: secName,
        classId,
        classTeacherId: `teacher_${faker.number.int({ min: 1, max: 100 })}`,
        capacity: 30
      });
    });
  });
  return { classes, sections };
};

const generateStudents = (count: number, sections: any[]) => {
  return Array.from({ length: count }).map((_, i) => {
    const section = faker.helpers.arrayElement(sections);
    return {
      id: `student_${i + 1}`,
      userId: `user_s_${i + 1}`,
      enrollmentNo: `ENR${faker.string.numeric(5)}`,
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      dateOfBirth: faker.date.birthdate({ min: 5, max: 18, mode: 'age' }).toISOString(),
      gender: faker.helpers.arrayElement(['Male', 'Female', 'Other']),
      bloodGroup: faker.helpers.arrayElement(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      address: faker.location.streetAddress(),
      classId: section.classId,
      sectionId: section.id,
      guardianName: faker.person.fullName(),
      guardianPhone: faker.phone.number(),
      guardianEmail: faker.internet.email(),
      schoolId: SCHOOL_ID
    };
  });
};

const generateTeachers = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `teacher_${i + 1}`,
    userId: `user_t_${i + 1}`,
    employeeId: `EMP${faker.string.numeric(4)}`,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    department: faker.helpers.arrayElement(['Mathematics', 'Science', 'English', 'History', 'Physical Education', 'Arts', 'Computer Science']),
    joiningDate: faker.date.past({ years: 10 }).toISOString(),
    qualification: faker.helpers.arrayElement(["B.Ed", "M.Ed", "M.Sc", "M.A", "Ph.D"]),
    schoolId: SCHOOL_ID
  }));
};

const generateStaff = (count: number) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `staff_${i + 1}`,
    userId: `user_st_${i + 1}`,
    employeeId: `STF${faker.string.numeric(4)}`,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    role: faker.helpers.arrayElement(['Accountant', 'Librarian', 'Driver', 'Security', 'Lab Assistant', 'Office Staff']),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    schoolId: SCHOOL_ID
  }));
};

const generateBooks = (count: number) => {
  return Array.from({ length: count }).map((_, i) => {
    const quantity = faker.number.int({ min: 1, max: 10 });
    return {
      id: `book_${i + 1}`,
      isbn: faker.commerce.isbn(),
      title: faker.music.songName() + ' ' + faker.word.noun(),
      author: faker.person.fullName(),
      category: faker.helpers.arrayElement(['Fiction', 'Non-Fiction', 'Science', 'Mathematics', 'History', 'Literature']),
      quantity,
      available: faker.number.int({ min: 0, max: quantity }),
      schoolId: SCHOOL_ID
    };
  });
};

// Orchestrator
const run = () => {
  const schools = generateSchools();
  const { classes, sections } = generateClassesAndSections();
  const students = generateStudents(500, sections);
  const teachers = generateTeachers(100);
  const staff = generateStaff(50);
  const books = generateBooks(2000);

  fs.writeFileSync(path.join(DATA_DIR, 'schools.json'), JSON.stringify(schools, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'classes.json'), JSON.stringify(classes, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'sections.json'), JSON.stringify(sections, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'students.json'), JSON.stringify(students, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'teachers.json'), JSON.stringify(teachers, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'staff.json'), JSON.stringify(staff, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'books.json'), JSON.stringify(books, null, 2));

  console.log('Mock data generated successfully in src/data/');
};

run();
