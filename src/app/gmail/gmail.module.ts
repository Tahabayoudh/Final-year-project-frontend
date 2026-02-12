import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GmailRoutingModule } from './gmail-routing.module';
import { EmailListComponent } from './email-list/email-list.component';


@NgModule({
  declarations: [
    EmailListComponent
  ],
  imports: [
    CommonModule,
    GmailRoutingModule
  ]
})
export class GmailModule { }
