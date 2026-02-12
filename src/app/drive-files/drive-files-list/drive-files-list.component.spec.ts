import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriveFilesListComponent } from './drive-files-list.component';

describe('DriveFilesListComponent', () => {
  let component: DriveFilesListComponent;
  let fixture: ComponentFixture<DriveFilesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DriveFilesListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DriveFilesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
