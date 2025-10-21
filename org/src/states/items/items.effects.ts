import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AppState } from "../app.state";
import { Store } from "@ngrx/store";
import { ItemService } from "../../services/itemservice";
import { addItem, loadItems, loadItemsError, loadItemsSuccess } from "./items.actions";
import { catchError, from, map, of, switchMap, withLatestFrom } from "rxjs";
import { selectAllItems } from "./items.selector";


@Injectable()
export class ItemsEffects {
    constructor(
        private actions: Actions,
        private store: Store<AppState>,
        private itemService: ItemService
    ) {}

    loadItems$ = createEffect(() => this.actions.pipe(
        ofType(loadItems),
        switchMap(() => from(this.itemService.getAllItems()).pipe(
            map((items) => loadItemsSuccess({items: items})),
            catchError((error) => of(loadItemsError({error})))
        )),
    ));

    saveItems$ = createEffect(() => this.actions.pipe(
        ofType(addItem),
        withLatestFrom(this.store.select(selectAllItems)),
        switchMap(([action, items]) => from(this.itemService.saveItems(items)))
    ));
}