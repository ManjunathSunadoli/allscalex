export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type LearningMode = 'Live Online' | 'Classroom' | 'Flexible';
export interface Course { id:number; slug:string; category:string; title:string; description:string; level:CourseLevel; duration:string; mode:LearningMode; featured:boolean; accent:string; skills:string[]; modules:{title:string;topics:string[]}[]; outcomes:string[]; prerequisites:string[]; }
