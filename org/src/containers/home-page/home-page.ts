import { Component } from '@angular/core';
import { HomePageView } from '../../presentational/home-page-view/home-page-view';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-home-page',
  imports: [HomePageView],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  itemForm = new FormGroup({
    title: new FormControl(''),
    description: new FormControl(''),
  })
}
