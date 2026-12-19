import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should start in initial cover state and reveal invite sections after intro ends', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const initialText = compiled.textContent ?? '';
    expect(initialText).toContain('Harsh');
    expect(initialText).toContain('Pragya');
    expect(initialText).toContain('Open Invite');
    expect(compiled.querySelector('#invite')).toBeNull();

    app.onIntroEnded();
    fixture.detectChanges();
    await fixture.whenStable();

    const unlockedText = compiled.textContent ?? '';
    expect(compiled.querySelector('#invite')).not.toBeNull();
    expect(unlockedText).toContain('Harsh Gupta');
    expect(unlockedText).toContain('Renu Gupta & Sanjay Gupta');
    expect(unlockedText).toContain('Pragya Bansal');
    expect(unlockedText).toContain('Anita Bansal & Pawan Bansal');
    expect(unlockedText).toContain('The Celebrations');
    expect(unlockedText).toContain('Shri Ganesh Pujan');
    expect(unlockedText).toContain('Mehndi Ceremony');
    expect(unlockedText).toContain('Haldi & Carnival');
    expect(unlockedText).toContain('Yellow & Mustard');
    expect(unlockedText).toContain('Royal Maroon & Gold');
    expect(unlockedText).toContain('Pastel Ivory & Safa');
    expect(unlockedText).toContain('Shubh Lagna');
    expect(unlockedText).toContain('Crimson, Silk & Gold');
    expect(unlockedText).toContain('Ashirwad Samaroh & Svaruchibhoj');
    expect(unlockedText).toContain('Festive Ethnic & Pastels');
    expect(unlockedText).toContain('A Walk Together');
    expect(unlockedText).toContain('Mansa Club & Resort');
    expect(unlockedText).toContain('Get Directions');
  });
});
