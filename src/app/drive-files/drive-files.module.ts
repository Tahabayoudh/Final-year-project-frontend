import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DriveFilesRoutingModule } from './drive-files-routing.module';
import { DriveFilesListComponent } from './drive-files-list/drive-files-list.component';
import { DriveFileUploadComponent } from './drive-file-upload/drive-file-upload.component';


@NgModule({
  declarations: [
    DriveFilesListComponent,
    DriveFileUploadComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    DriveFilesRoutingModule
  ]
})
export class DriveFilesModule { }
