import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccuielRoutingModule } from './accuiel-routing.module';
import { HomeComponent } from './home/home.component';


@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    CommonModule,
    AccuielRoutingModule
  ]
})
export class AccuielModule { }
