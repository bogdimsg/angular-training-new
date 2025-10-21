import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddItemView } from './add-item-view';

describe('AddItemView', () => {
  let component: AddItemView;
  let fixture: ComponentFixture<AddItemView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddItemView],
    }).compileComponents();

    fixture = TestBed.createComponent(AddItemView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
