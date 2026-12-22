import { Routes } from '@angular/router';
export const routes: Routes = [
 {path:'', loadComponent:()=>import('./features/home/home.component').then(m=>m.HomeComponent), title:'AllscaleX | Learn. Build. Advance.'},
 {path:'courses', loadComponent:()=>import('./features/courses/courses.component').then(m=>m.CoursesComponent), title:'Explore Courses | AllscaleX'},
 {path:'courses/:slug', loadComponent:()=>import('./features/course-details/course-details.component').then(m=>m.CourseDetailsComponent), title:'Course Details | AllscaleX'},
 {path:'contact', loadComponent:()=>import('./features/contact/contact.component').then(m=>m.ContactComponent), title:'Talk to Our Team | AllscaleX'},
 {path:'about', loadComponent:()=>import('./features/simple-page/simple-page.component').then(m=>m.SimplePageComponent), title:'About AllscaleX'},
 {path:'training', loadComponent:()=>import('./features/simple-page/simple-page.component').then(m=>m.SimplePageComponent), title:'Training Programs | AllscaleX'},
 {path:'corporate-training', loadComponent:()=>import('./features/simple-page/simple-page.component').then(m=>m.SimplePageComponent), title:'Corporate Training | AllscaleX'},
 {path:'career-support', loadComponent:()=>import('./features/simple-page/simple-page.component').then(m=>m.SimplePageComponent), title:'Career Support | AllscaleX'},
 {path:'events', loadComponent:()=>import('./features/simple-page/simple-page.component').then(m=>m.SimplePageComponent), title:'Events | AllscaleX'},
 {path:'blog', loadComponent:()=>import('./features/simple-page/simple-page.component').then(m=>m.SimplePageComponent), title:'Insights | AllscaleX'},
 {path:'**', redirectTo:''}
];
