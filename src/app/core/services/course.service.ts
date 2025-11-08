import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Course, CreateCourseRequest, UpdateCourseRequest } from '../../shared/models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private courses: Course[] = [
    {
      id: 1,
      name: 'Introducción a Angular',
      duration: 40,
      nivel: 'Básico',
      cuatrimestre: 1
    },
    {
      id: 2,
      name: 'TypeScript Avanzado',
      duration: 60,
      nivel: 'Avanzado',
      cuatrimestre: 2
    },
    {
      id: 3,
      name: 'Desarrollo Web con HTML y CSS',
      duration: 30,
      nivel: 'Básico',
      cuatrimestre: 1
    },
    {
      id: 4,
      name: 'JavaScript Intermedio',
      duration: 45,
      nivel: 'Intermedio',
      cuatrimestre: 2
    }
  ];

  private coursesSubject = new BehaviorSubject<Course[]>(this.courses);
  private nextId = 5;

  constructor() { }

  // Obtener todos los cursos
  getCourses(): Observable<Course[]> {
    return this.coursesSubject.asObservable();
  }

  // Obtener un curso por ID
  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

  // Crear un nuevo curso
  createCourse(courseData: CreateCourseRequest): Course {
    const newCourse: Course = {
      id: this.nextId++,
      ...courseData
    };
    
    this.courses.push(newCourse);
    this.coursesSubject.next([...this.courses]);
    return newCourse;
  }

  // Actualizar un curso existente
  updateCourse(courseData: UpdateCourseRequest): Course | null {
    const index = this.courses.findIndex(course => course.id === courseData.id);
    
    if (index !== -1) {
      this.courses[index] = { ...courseData };
      this.coursesSubject.next([...this.courses]);
      return this.courses[index];
    }
    
    return null;
  }

  // Eliminar un curso
  deleteCourse(id: number): boolean {
    const index = this.courses.findIndex(course => course.id === id);
    
    if (index !== -1) {
      this.courses.splice(index, 1);
      this.coursesSubject.next([...this.courses]);
      return true;
    }
    
    return false;
  }

  // Filtrar cursos por nivel
  getCoursesByLevel(nivel: 'Básico' | 'Intermedio' | 'Avanzado'): Course[] {
    return this.courses.filter(course => course.nivel === nivel);
  }

  // Filtrar cursos por cuatrimestre
  getCoursesBySemester(cuatrimestre: number): Course[] {
    return this.courses.filter(course => course.cuatrimestre === cuatrimestre);
  }
}