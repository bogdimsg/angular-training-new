import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomePageView } from './home-page-view';

describe('HomePageView', () => {
  let component: HomePageView;
  let fixture: ComponentFixture<HomePageView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageView],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePageView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
