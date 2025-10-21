import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ItemModel } from '../../states/items/items.reducer';

@Component({
  selector: 'app-add-item-view',
  imports: [ReactiveFormsModule],
  templateUrl: './add-item-view.html',
  styleUrl: './add-item-view.css',
})
export class AddItemView {
  itemForm = input<FormGroup>();
  handleSubmit = output<ItemModel>();

  handleSubmitForm() {
    const item: ItemModel = {
      id: undefined,
      title: this.itemForm().controls.title.value,
      description: this.itemForm().controls.description.value,
    };
    this.handleSubmit.emit(item);
  }
}
