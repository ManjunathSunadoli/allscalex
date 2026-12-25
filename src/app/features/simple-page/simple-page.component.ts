import { Component, inject } from '@angular/core'; import { ActivatedRoute, RouterLink } from '@angular/router';
@Component({selector:'app-simple-page',standalone:true,imports:[RouterLink],template:`@if(route.snapshot.routeConfig?.path === 'about'){
<section class="page-hero"><span class="kicker">ABOUT ALLSCALEX</span>
<h1 lang="kn" style="letter-spacing:normal;line-height:1.55">ಕನ್ನಡದಲ್ಲಿ ಕಲಿಯೋಣ.<br>ಐಟಿ ವೃತ್ತಿಗೆ ಸಿದ್ಧರಾಗೋಣ.</h1>
<p>AllscaleX helps Kannada speakers build practical skills for IT careers. Learn concepts in Kannada and practise the English technical terms you’ll see in documentation and interviews.</p>
<a routerLink="/courses" class="btn">Explore courses →</a></section>
<section class="page-body"><h2>Why we teach in Kannada</h2>
<p>Learning a new tool is hard enough when you’re also translating every sentence in your head. Here you can ask questions in Kannada, work through an example and learn how to explain what you did.</p>
<p>Whether you’re a student, a recent graduate or changing careers, our goal is to help you build a project you can demonstrate in an interview.</p>
<h2>What a practical lesson looks like</h2>
<p>Your application runs on your laptop but fails on a teammate’s computer. What changed? In a DevOps lab, you can compare the two environments, package the application with Docker and run it on both machines. Then you explain why the fix worked.</p>
<div class="placeholder" lang="kn"><b>ನಮ್ಮ ಉದ್ದೇಶ</b><p style="color:#38345c">ಭಾಷೆ ಯಾರ ಕನಸಿಗೂ ಅಡ್ಡಿಯಾಗಬಾರದು. ಪ್ರತಿಯೊಬ್ಬ ಕನ್ನಡಿಗರೂ ತಂತ್ರಜ್ಞಾನವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು, ಸ್ವತಃ ಪ್ರಯೋಗ ಮಾಡಿ, ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಐಟಿ ಉದ್ಯೋಗಕ್ಕೆ ಸಿದ್ಧರಾಗಲು ನೆರವಾಗುವುದೇ ನಮ್ಮ ಉದ್ದೇಶ.</p></div>
<a routerLink="/courses/devops-engineering">View the DevOps syllabus →</a><p>Unsure where to start? <a routerLink="/contact">Tell us what you want to learn.</a></p></section>
} @else {<section class="page-hero"><span class="kicker">ALLSCALEX</span><h1>{{title}}</h1><p>{{description}}</p><a routerLink="/contact" class="btn">Talk to our team ↗</a></section><section class="page-body"><h2>Build skills with intention.</h2><p>This page is a content-ready foundation. Add verified AllscaleX information, confirmed services, program details and approved imagery before publishing.</p><div class="placeholder"><b>Content configuration required</b><span>Replace this editable draft with approved business information. No unverified claims, testimonials, contact details or placement promises are displayed.</span></div><a routerLink="/courses">Explore available course examples →</a></section>}`,styleUrl:'./simple-page.component.scss'}) export class SimplePageComponent {protected route=inject(ActivatedRoute);get title(){return String(this.route.snapshot.routeConfig?.title??'AllscaleX').replace(' | AllscaleX','')}get description(){return 'Explore practical learning opportunities and discover how structured technology training can support your next step.'}}

