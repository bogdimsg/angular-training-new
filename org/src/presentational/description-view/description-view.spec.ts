import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DescriptionView } from './description-view';

describe('DescriptionView', () => {
  let component: DescriptionView;
  let fixture: ComponentFixture<DescriptionView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DescriptionView],
    }).compileComponents();

    fixture = TestBed.createComponent(DescriptionView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
