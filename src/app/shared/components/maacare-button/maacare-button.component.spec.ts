import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaacareButtonComponent } from './maacare-button.component';

describe('MaacareButtonComponent', () => {
  let component: MaacareButtonComponent;
  let fixture: ComponentFixture<MaacareButtonComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MaacareButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
