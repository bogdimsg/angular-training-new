import { createSelector } from "@ngrx/store";
import { AppState } from "../app.state";
import { ItemState } from "./items.reducer";


export const selectItems = (state: AppState) => state.items;

export const selectAllItems = createSelector(
    selectItems,
    (state: ItemState) => state.items,
);

export const selectItem = (id) => createSelector(
    selectItems,
    (state: ItemState) => state.items.find((value) => value.id === id)
);