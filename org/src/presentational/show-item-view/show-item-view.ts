import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { ItemModel } from '../../states/items/items.reducer';

@Component({
  selector: 'app-show-item-view',
  imports: [CommonModule],
  templateUrl: './show-item-view.html',
  styleUrl: './show-item-view.css',
})
export class ShowItemView {
  allItems = input.required<ItemModel[]>();
  goToDescription = output<string>();
  updateItem = output<ItemModel>();
  deleteItem = output<string>();

  goToDescriptionInternal(id: string) {
    this.goToDescription.emit(id);
  }

  updateItemInternal(id, title, description) {
    this.updateItem.emit({id, title, description});
  }
  
  removeItem($event) {
    console.log($event);
    this.deleteItem.emit($event.id);
  }
}
