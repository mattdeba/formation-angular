import { TestBed, TestBed as UnitTestApplication } from '@angular/core/testing';
import { App } from './app';

fdescribe('App', () => {
  
  beforeEach(async () => {
    await UnitTestApplication.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = UnitTestApplication.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = UnitTestApplication.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, app-dashboard');
  });
  
});
