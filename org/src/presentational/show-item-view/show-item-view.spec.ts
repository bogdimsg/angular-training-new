import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShowItemView } from './show-item-view';

describe('ShowItemView', () => {
  let component: ShowItemView;
  let fixture: ComponentFixture<ShowItemView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowItemView],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowItemView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
