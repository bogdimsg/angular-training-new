import { Component } from '@angular/core';
import { DescriptionView } from '../../presentational/description-view/description-view';

@Component({
  selector: 'app-description',
  imports: [DescriptionView],
  templateUrl: './description.html',
  styleUrl: './description.css',
})
export class Description {}
