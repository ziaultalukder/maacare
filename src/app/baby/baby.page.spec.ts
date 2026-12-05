import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BabyPage } from './baby.page';

describe('BabyPage', () => {
  let component: BabyPage;
  let fixture: ComponentFixture<BabyPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BabyPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
