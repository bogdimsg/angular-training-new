import { createAction, props } from '@ngrx/store';
import { ItemModel } from './items.reducer';


export const addItem = createAction(
    '[Item Page] Add Item',
    props<{title: string, description: string}>()
);

export const updateItem = createAction(
    '[Item Page] Update Item',
    props<{id: string, title: string, description: string}>()
);

export const deleteItem = createAction(
    '[Item Page] Delete Item',
    props<{id: string}>()
);

export const loadItems = createAction(
    '[Item Page] Load Items',
);

export const loadItemsSuccess = createAction(
    '[Item Page] Load Items Success',
    props<{items: ItemModel[]}>(),
);

export const loadItemsError = createAction(
    '[Item Page] Load Items Error',
    props<{error: string}>(),
);