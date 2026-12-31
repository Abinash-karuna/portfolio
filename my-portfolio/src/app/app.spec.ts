import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the portfolio page at the root route', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('#hero-title')?.textContent).toContain(
      'ABINASH K',
    );
    expect(compiled.querySelectorAll('.project-image')).toHaveLength(4);
    expect(compiled.querySelector('#experience')?.textContent).toContain(
      'Junior Engineer',
    );
    expect(compiled.querySelector('#experience')?.textContent).not.toMatch(
      /\b(?:HSC|SSLC)\b/,
    );
    expect(compiled.querySelector('.hero-socials')).toBeNull();
    expect(compiled.querySelector('#projects')?.textContent).toContain(
      'Wallet Application',
    );
    expect(compiled.querySelector('#certifications')?.textContent).toContain(
      'Associate Cloud Engineer Certification',
    );
    expect(compiled.querySelector('#publication')?.textContent).toContain(
      'A Contemporary Voice Assisted LIDAR',
    );
  });
});
