import { createReducer, on } from '@ngrx/store';
import { addItem, deleteItem, loadItems, loadItemsError, loadItemsSuccess, updateItem } from './items.actions';


export interface ItemModel {
  id: string,
  title: string,
  description: string,
}

export interface ItemState {
  items: ItemModel[];
  error: string;
  status: 'pending' | 'loading' | 'error' | 'success';
}

export const initialItemState: ItemState = {
  items: [],
  error: null,
  status: 'pending',
};


export const itemReducer = createReducer(
  initialItemState,
  on(addItem, (state, { title, description }) => ({
    ...state,
    items: [...state.items, { id: Date.now().toString(), title: title, description: description }],
  })),
  on(updateItem, (state, { id, title, description }) => ({
    ...state,
    items: state.items.map((value) => {
      if (value.id === id) {
        return {id: value.id, title, description} as ItemModel;
      }
      return value;
    }),
  })),
  on(deleteItem, (state, { id }) => ({
    ...state,
    items: state.items.filter((value) => {value.id !== id}),
  })),
  on(loadItems, (state) => ({...state, status: 'loading'})),
  on(loadItemsSuccess, (state, {items}) => ({...state, items, status: 'success'})),
  on(loadItemsError, (state, {error}) => ({...state, error, status: 'error'})),
);