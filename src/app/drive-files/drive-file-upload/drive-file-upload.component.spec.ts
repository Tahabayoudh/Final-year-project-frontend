import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriveFileUploadComponent } from './drive-file-upload.component';

describe('DriveFileUploadComponent', () => {
  let component: DriveFileUploadComponent;
  let fixture: ComponentFixture<DriveFileUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DriveFileUploadComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DriveFileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
