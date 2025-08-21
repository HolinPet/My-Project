import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiProductCounterComponent } from './ui-product-counter.component';

describe('UiProductCounterComponent', () => {
  let component: UiProductCounterComponent;
  let fixture: ComponentFixture<UiProductCounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiProductCounterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UiProductCounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
