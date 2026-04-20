export class Student {
    FirstName: string;
    LastName: string;
    Faculty: string;
    Course: number;
    StudyForm: 'budget' | 'contract';


    constructor(firstName: string, lastName: string, faculty: string, course: number, studyForm: 'budget' | 'contract') {
        this.FirstName = firstName;
        this.LastName = lastName;
        this.Faculty = faculty;
        this.Course = course;
        this.StudyForm = studyForm;
    }
}

export const students: Student[] = [
    new Student("Ivan", "Ivanenko", "Computer Science", 3, "budget"),
    new Student("Petro", "Petrenko", "Computer Science", 1, "contract"),
    new Student("Anna", "Shevchenko", "Math", 2, "budget"),
    new Student("Oleg", "Bondarenko", "Computer Science", 1, "contract"),
    new Student("Olena", "Koval", "Physics", 4, "budget"),
    new Student("Taras", "Melnyk", "Computer Science", 3, "budget"),
    new Student("Nazar", "Tkachenko", "Computer Science", 2, "contract"),
    new Student("Iryna", "Boyko", "Math", 1, "budget"),
    new Student("Andrii", "Lysenko", "Computer Science", 2, "contract"),
    new Student("Svitlana", "Marchenko", "Physics", 4, "budget"),
    new Student("Denys", "Kravchenko", "Computer Science", 3, "contract"),
    new Student("Maksym", "Savchenko", "Computer Science", 3, "contract"),
    new Student("Kateryna", "Hrytsenko", "Math", 1, "budget"),
    new Student("Yulia", "Romanenko", "Computer Science", 3, "budget"),
    new Student("Artem", "Kozak", "Computer Science", 2, "contract"),
    new Student("Dmytro", "Polishchuk", "Computer Science", 4, "budget"),
    new Student("Vlad", "Shapoval", "Math", 1, "contract"),
    new Student("Roman", "Zhuk", "Computer Science", 3, "contract"),
    new Student("Alina", "Klimenko", "Physics", 3, "contract"),
    new Student("Oksana", "Bilyk", "Computer Science", 1, "budget"),
];

console.log(students);

function countContractStudents3CourseCS(students: Student[]) {
    let count = 0;

    for (let i = 0; i < students.length; i++) {
        if (students[i].Course === 3 && students[i].StudyForm === 'contract' && students[i].Faculty === 'Computer Science') {
            count++
        }
    }

    return count;
}

let result = countContractStudents3CourseCS(students);

console.log(result);