import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyLon } from './apply-lon';

describe('ApplyLon', () => {
  let component: ApplyLon;
  let fixture: ComponentFixture<ApplyLon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyLon],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplyLon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
