import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AutomatisationRoutingModule } from './automatisation-routing.module';
import { AutomatisationShowComponent } from './automatisation-show/automatisation-show.component';


@NgModule({
  declarations: [
    AutomatisationShowComponent,
  ],
  imports: [
    CommonModule,
    AutomatisationRoutingModule
  ]
})
export class AutomatisationModule { }
