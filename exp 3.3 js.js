// Base class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`Hi, I'm ${this.name}, and I'm ${this.age} years old.`);
  }
}

// Student subclass
class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    console.log(`${this.name} is studying for grade ${this.grade}.`);
  }
}

// Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  teach() {
    console.log(`${this.name} is teaching ${this.subject}.`);
  }
}

// Example usage:
const student1 = new Student("Alice", 16, 10);
student1.introduce();  // Hi, I'm Alice, and I'm 16 years old.
student1.study();      // Alice is studying for grade 10.

const teacher1 = new Teacher("Mr. Smith", 40, "Math");
teacher1.introduce();  // Hi, I'm Mr. Smith, and I'm 40 years old.
teacher1.teach();      // Mr. Smith is teaching Math.
