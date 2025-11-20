import { Component } from '@angular/core';

@Component({
  selector: 'ui-ul,ul',
  imports: [],
  templateUrl: './ul.html',
  styleUrl: './ul.scss',
  host:{
    '[attr.class]':"'list-group m-3'"
  }
})
export class UIUl {

}
