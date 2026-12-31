import { TestBed, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { ScratchPadNavbar } from './nav';

describe('ScratchPadNavbar', () => {
  let fixture: ComponentFixture<ScratchPadNavbar>;
  let component: ScratchPadNavbar;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScratchPadNavbar, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ScratchPadNavbar);
    component = fixture.componentInstance;
  });

  it('creates', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('renders default title and logo', () => {
    fixture.detectChanges();

    const img = fixture.debugElement.query(By.css('img.logo'))?.nativeElement as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.getAttribute('alt')).toBe('logo');

    const titleEl = fixture.debugElement.query(By.css('.center .title'))?.nativeElement as HTMLElement;
    expect(titleEl).toBeTruthy();
    expect(titleEl.textContent?.trim()).toBe('Scratch Pad');
  });

  it('accepts `logo` and `title` inputs', () => {
    const testLogo = '/assets/test-logo.png';
    const testTitle = 'My App';
    fixture.componentRef.setInput('logo', testLogo);
    fixture.componentRef.setInput('title', testTitle);
    fixture.detectChanges();

    const img = fixture.debugElement.query(By.css('img.logo'))?.nativeElement as HTMLImageElement;
    expect(img.src).toContain(testLogo);

    const titleEl = fixture.debugElement.query(By.css('.center .title'))?.nativeElement as HTMLElement;
    expect(titleEl.textContent?.trim()).toBe(testTitle);
  });
});
