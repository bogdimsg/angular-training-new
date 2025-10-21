import { Injectable } from '@angular/core';
import { ItemModel } from '../states/items/items.reducer';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private storageInitialised = false;

  constructor(private storage: Storage) {}

  async getAllItems(): Promise<ItemModel[]> {
    if (!this.storageInitialised) await this.storage.create();

    return (await this.storage.get('items')) || [];
  }

  async saveItems(todos: ItemModel[]) {
    if (!this.storageInitialised) await this.storage.create();

    return this.storage.set('items', todos);
  }
}
