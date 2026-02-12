import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutomatisationShowComponent } from './automatisation-show.component';

describe('AutomatisationShowComponent', () => {
  let component: AutomatisationShowComponent;
  let fixture: ComponentFixture<AutomatisationShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutomatisationShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AutomatisationShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
