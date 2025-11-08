import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Course } from '../../shared/models/course.model';
import { CourseService } from '../../core/services/course.service';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.css']
})
export class CourseFormComponent implements OnInit {
  courseForm: FormGroup;
  isEditMode = false;
  courseId: number | null = null;
  
  nivelesDisponibles = ['Básico', 'Intermedio', 'Avanzado'];
  cuatrimestresDisponibles = [1, 2, 3, 4];

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.courseForm = this.createForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.courseId = +params['id'];
        this.loadCourse();
      }
    });
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      duration: ['', [Validators.required, Validators.min(1), Validators.max(200)]],
      nivel: ['', Validators.required],
      cuatrimestre: ['', Validators.required]
    });
  }

  private loadCourse(): void {
    if (this.courseId) {
      const course = this.courseService.getCourseById(this.courseId);
      if (course) {
        this.courseForm.patchValue({
          name: course.name,
          duration: course.duration,
          nivel: course.nivel,
          cuatrimestre: course.cuatrimestre
        });
      } else {
        this.router.navigate(['/course-list']);
      }
    }
  }

  onSubmit(): void {
    if (this.courseForm.valid) {
      const formValue = this.courseForm.value;
      
      if (this.isEditMode && this.courseId) {
        // Actualizar curso existente
        const updateData = {
          id: this.courseId,
          ...formValue
        };
        
        const updatedCourse = this.courseService.updateCourse(updateData);
        if (updatedCourse) {
          this.router.navigate(['/course-list']);
        }
      } else {
        // Crear nuevo curso
        this.courseService.createCourse(formValue);
        this.router.navigate(['/course-list']);
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.courseForm.controls).forEach(key => {
      const control = this.courseForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.router.navigate(['/course-list']);
  }

  // Métodos para validación
  isFieldInvalid(fieldName: string): boolean {
    const field = this.courseForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.courseForm.get(fieldName);
    if (field && field.errors && (field.dirty || field.touched)) {
      if (field.errors['required']) {
        return `${this.getFieldLabel(fieldName)} es requerido`;
      }
      if (field.errors['minlength']) {
        return `${this.getFieldLabel(fieldName)} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
      if (field.errors['maxlength']) {
        return `${this.getFieldLabel(fieldName)} no puede tener más de ${field.errors['maxlength'].requiredLength} caracteres`;
      }
      if (field.errors['min']) {
        return `${this.getFieldLabel(fieldName)} debe ser mayor a ${field.errors['min'].min}`;
      }
      if (field.errors['max']) {
        return `${this.getFieldLabel(fieldName)} no puede ser mayor a ${field.errors['max'].max}`;
      }
    }
    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      name: 'El nombre del curso',
      duration: 'La duración',
      nivel: 'El nivel',
      cuatrimestre: 'El cuatrimestre'
    };
    return labels[fieldName] || fieldName;
  }
}