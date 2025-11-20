import { Component } from '@angular/core';

@Component({
  selector: 'ui-li,li',
  imports: [],
  templateUrl: './li.html',
  styleUrl: './li.scss',
  host: {
    '[attr.class]': "'list-group-item d-flex justify-content-between'"
  }
})
export class UILi {

}
