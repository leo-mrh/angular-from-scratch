export interface Course {
  id: number;
  name: string;
  duration: number;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado' | string;
  cuatrimestre: number;
}

export interface CreateCourseRequest {
  name: string;
  duration: number;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado' | string;
  cuatrimestre: number;
}

export interface UpdateCourseRequest extends CreateCourseRequest {
  id: number;
}
