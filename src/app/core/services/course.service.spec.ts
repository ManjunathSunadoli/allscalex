import { TestBed } from '@angular/core/testing';
import { CourseService } from './course.service';

describe('CourseService', () => {
  let service: CourseService;
  beforeEach(() => { TestBed.configureTestingModule({}); service = TestBed.inject(CourseService); });
  it('provides sample courses with unique slugs', () => {
    const courses = service.courses();
    expect(courses.length).toBeGreaterThan(0);
    expect(new Set(courses.map(course => course.slug)).size).toBe(courses.length);
  });
  it('looks up a course by slug', () => {
    expect(service.getBySlug('angular-development')?.title).toContain('Angular');
    expect(service.getBySlug('missing-course')).toBeUndefined();
  });
  it('exposes categories including All', () => { expect(service.categories()[0]).toBe('All'); });
});
