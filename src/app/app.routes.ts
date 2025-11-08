import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { CounterPageComponent } from './pages/counter-page/counter-page.component';
import { StructuralDirectivesComponent } from './pages/structural-directives/structural-directives.component'; 
import { AttributeDirectivesPageComponent } from './pages/attribute-directives-page/attribute-directives-page.component';
import { DataBindingPageComponent } from './pages/data-binding-page/data-binding-page.component';
import { ServicePageComponent } from './pages/service-page/service-page.component';
import { CourseListComponent } from './pages/course-list/course-list.component';
import { CourseFormComponent } from './pages/course-form/course-form.component';
import { PipesPageComponent } from './pages/pipes-page/pipes-page';

export const routes: Routes = [
    { path: '', component: HomePageComponent },
    { path: 'counter', component: CounterPageComponent},
    { path: 'structural-directives', component: StructuralDirectivesComponent}, 
    { path : 'attribute-directives', component: AttributeDirectivesPageComponent },
    { path : 'data-binding', component: DataBindingPageComponent },
    { path : 'service', component: ServicePageComponent },
    { path : 'course-list', component: CourseListComponent},
    { path : 'course-form', component: CourseFormComponent},
    { path : 'course-form/:id', component: CourseFormComponent},
    { path : 'pipes', component: PipesPageComponent },


    {
        path: '**', redirectTo: '', pathMatch: 'full' 
    }

];