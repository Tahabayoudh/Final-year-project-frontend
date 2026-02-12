import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Add this import
import { SidebarComponent } from './sidebar/sidebar.component';
import { SidenavComponent } from './sidenav/sidenav.component';

@NgModule({
  declarations: [
    SidebarComponent,
    SidenavComponent
  ],
  imports: [
    CommonModule,
    RouterModule // Add RouterModule to imports
  ],
  exports: [SidebarComponent, SidenavComponent]
})
export class LayoutModule { }
