import { Component, input } from '@angular/core';
import { AddItem } from '../../containers/add-item/add-item';
import { ShowItem } from '../../containers/show-item/show-item';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-home-page-view',
  imports: [AddItem, ShowItem],
  templateUrl: './home-page-view.html',
  styleUrl: './home-page-view.css',
})
export class HomePageView {
  itemForm = input<FormGroup>();
}
