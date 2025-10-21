import { Component, OnDestroy, OnInit } from '@angular/core';
import { DescriptionView } from '../../presentational/description-view/description-view';
import { ItemModel } from '../../states/items/items.reducer';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectItem } from '../../states/items/items.selector';

@Component({
  selector: 'app-description',
  imports: [DescriptionView],
  templateUrl: './description.html',
  styleUrl: './description.css',
})
export class Description implements OnInit, OnDestroy{
  routeSub: Subscription;
  item: ItemModel = null;

  constructor(private route: ActivatedRoute, private store: Store) {}

  ngOnInit() {
    this.routeSub = this.route.params.subscribe(params => {
      this.store.select(selectItem(params['id']))
        .subscribe((item) => {
          this.item = item;
        });
    });
  }

  ngOnDestroy() {
    this.routeSub.unsubscribe();
  }
}
