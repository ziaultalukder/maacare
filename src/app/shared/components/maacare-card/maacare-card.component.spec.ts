import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaacareCardComponent } from './maacare-card.component';

describe('MaacareCardComponent', () => {
  let component: MaacareCardComponent;
  let fixture: ComponentFixture<MaacareCardComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MaacareCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
