import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Course } from '../../shared/models/course.model';
import { CourseService } from '../../core/services/course.service';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css'],
})
export class CourseListComponent implements OnInit {
  courses$: Observable<Course[]>;
  selectedLevel: string = 'all';
  selectedSemester: string = 'all';

  constructor(private courseService: CourseService) {
    this.courses$ = this.courseService.getCourses();
  }

  ngOnInit(): void {
    // Component initialization
  }

  deleteCourse(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      this.courseService.deleteCourse(id);
    }
  }

  filterByLevel(level: string): void {
    this.selectedLevel = level;
    if (level === 'all') {
      this.courses$ = this.courseService.getCourses();
    } else {
      this.courses$ = this.courseService.getCourses();
    }
  }

  filterBySemester(semester: string): void {
    this.selectedSemester = semester;
    if (semester === 'all') {
      this.courses$ = this.courseService.getCourses();
    } else {
      this.courses$ = this.courseService.getCourses();
    }
  }

  getLevelBadgeClass(nivel: string): string {
    switch (nivel) {
      case 'Básico':
        return 'badge-basic';
      case 'Intermedio':
        return 'badge-intermediate';
      case 'Avanzado':
        return 'badge-advanced';
      default:
        return 'badge-default';
    }
  }
}