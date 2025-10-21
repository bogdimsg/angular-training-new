import { Component, input, OnInit } from '@angular/core';
import { ShowItemView } from '../../presentational/show-item-view/show-item-view';
import { Store } from '@ngrx/store';
import { selectAllItems } from '../../states/items/items.selector';
import { deleteItem, loadItems, updateItem } from '../../states/items/items.actions';
import { AsyncPipe } from '@angular/common';
import { ItemModel } from '../../states/items/items.reducer';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-item',
  imports: [ShowItemView, AsyncPipe],
  templateUrl: './show-item.html',
  styleUrl: './show-item.css',
})
export class ShowItem implements OnInit{
  itemForm = input<FormGroup>();
  allItems: any = [];

  constructor(private store: Store, private router: Router) {
    this.allItems = this.store.select(selectAllItems);
  }

  ngOnInit(): void {
    this.store.dispatch(loadItems());
  }

  goToDescription($event: string) {
    this.router.navigate(["/", $event]);
  }

  updateItem($event: ItemModel) {
    this.store.dispatch(updateItem({
      id: $event.id,
      title: this.itemForm().controls.title.value,
      description: this.itemForm().controls.description.value,
    }));
    this.itemForm().reset();
  }

  removeItem($event: string) {
    this.store.dispatch(deleteItem({id: $event}));
  }
}
