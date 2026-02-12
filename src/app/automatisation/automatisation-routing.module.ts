import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AutomatisationShowComponent } from './automatisation-show/automatisation-show.component';

const routes: Routes = [
  {path:'show',component:AutomatisationShowComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AutomatisationRoutingModule { }
