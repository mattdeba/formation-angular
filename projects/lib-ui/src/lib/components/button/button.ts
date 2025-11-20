import { Component, Directive } from '@angular/core';

@Directive({
  selector: 'ui-button, button',
  /*
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss', 
  */
  standalone: true,
  host: {
    '[attr.class]': "'btn btn-danger'"
  }
})
export class UIButton {

}
