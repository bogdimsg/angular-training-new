import { Component, input } from '@angular/core';
import { AddItemView } from '../../presentational/add-item-view/add-item-view';
import { addItem } from '../../states/items/items.actions';
import { Store } from '@ngrx/store';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-item',
  imports: [AddItemView],
  templateUrl: './add-item.html',
  styleUrl: './add-item.css',
})
export class AddItem {
  itemForm = input<FormGroup>();

  constructor(private store: Store) {}

  handleSubmit($event) {
    console.log($event);
    this.store.dispatch(addItem({title: $event.title, description: $event.description}));
    this.itemForm().reset();
  }
}
