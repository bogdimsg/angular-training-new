import { Component, input } from '@angular/core';
import { ItemModel } from '../../states/items/items.reducer';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-description-view',
  imports: [CommonModule],
  templateUrl: './description-view.html',
  styleUrl: './description-view.css',
})
export class DescriptionView {
  item = input<ItemModel>();
}
