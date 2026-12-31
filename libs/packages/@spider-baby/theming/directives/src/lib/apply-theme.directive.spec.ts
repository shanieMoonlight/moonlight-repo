import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ThemeOption } from '@spider-baby/material-theming/config';
import { SbThemeService } from '@spider-baby/material-theming/service';
import { SbApplyThemeDirective } from './apply-theme.directive';

// Mock SbThemeService
const mockSbThemeService = {
  applyTheme: jest.fn(),
  applyThemeByValue: jest.fn()
};

const themeOption_1 = ThemeOption.create({
  value: 'initial-theme-1',
  label: 'Initial Theme 1',
  primaryColor: '#FF0000',
  secondaryColor: '#00FF00'
})
const themeOption_2 = ThemeOption.create({
        value: 'initial-theme-2',
        label: 'Initial Theme 2',
        primaryColor: '#0000FF', 
        secondaryColor: '#FFFF00'
})

// Test component with string value
@Component({
  selector: 'sb-test-string-component', // Add unique selector
  standalone: true, // Make it standalone
  imports: [SbApplyThemeDirective], // Import the directive
  template: `<div [sbApplyTheme]="themeValue()"></div>`
})
class TestThemeComponent {
  themeValue = signal(themeOption_1);
}

// Test component with number value
@Component({
  selector: 'sb-test-number-component', // Add unique selector
  standalone: true, // Make it standalone
  imports: [SbApplyThemeDirective], // Import the directive
  template: `<div [sbApplyTheme]="themeNumber()"></div>`
})
class TestNumberComponent {
  themeNumber = signal(themeOption_2);
}

// Test component with ThemeOption object
@Component({
  selector: 'sb-test-object-component', // Add unique selector
  standalone: true, // Make it standalone
  imports: [SbApplyThemeDirective], // Import the directive
  template: `<div [sbApplyTheme]="themeObject"></div>`
})
class TestObjectComponent {
  themeObject: ThemeOption = ThemeOption.create({
    value: 'test-value',
    label: 'Test Theme',
    primaryColor: '#673AB7',
    secondaryColor: '#00BCD4',
    darkMode: 'light'
  });
}

// // Test component with attribute syntax
// @Component({
//   selector: 'sb-test-attribute-component', // Add unique selector
//   standalone: true, // Make it standalone
//   imports: [SbApplyThemeDirective], // Import the directive
//   template: `<div sbApplyTheme="attribute-theme"></div>`
// })
// class TestAttributeComponent { }

// Test component with undefined value
@Component({
  selector: 'sb-test-undefined-component', // Add unique selector
  standalone: true, // Make it standalone
  imports: [SbApplyThemeDirective], // Import the directive
  template: `<div [sbApplyTheme]="undefinedTheme"></div>`
})
class TestUndefinedComponent {
  undefinedTheme = undefined;
}

describe('SbApplyThemeDirective', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      // Remove the declarations array since we're using standalone components
      imports: [
        // Import the standalone components instead of declaring them
        TestThemeComponent,
        TestNumberComponent,
        TestObjectComponent,
        // TestAttributeComponent,
        TestUndefinedComponent
      ],
      providers: [
        { provide: SbThemeService, useValue: mockSbThemeService }
      ]
    });

    // Reset mock function calls before each test
    jest.clearAllMocks();
  });



  it('should apply theme when ThemeOption object is provided', () => {
    const fixture = TestBed.createComponent(TestObjectComponent);
    fixture.detectChanges();

    const element = fixture.debugElement.query(By.css('div')).nativeElement;
    const themeObject = fixture.componentInstance.themeObject;

    expect(mockSbThemeService.applyTheme).toHaveBeenCalledWith(
      themeObject,
      element
    );
    expect(mockSbThemeService.applyThemeByValue).not.toHaveBeenCalled();
  });


  it('should not call any theme methods when value is undefined', () => {
    const fixture = TestBed.createComponent(TestUndefinedComponent);
    fixture.detectChanges();

    expect(mockSbThemeService.applyTheme).not.toHaveBeenCalled();
  });

  it('should respond to input changes', () => {
    const fixture = TestBed.createComponent(TestThemeComponent);
    fixture.detectChanges();

    // First call with initial value
    expect(mockSbThemeService.applyTheme).toHaveBeenCalledTimes(1);

    // Change the input value
 fixture.componentInstance.themeValue.set(themeOption_2);
fixture.detectChanges();

    expect(mockSbThemeService.applyTheme).toHaveBeenCalledTimes(2);
  });
});