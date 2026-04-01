import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SusListComponent } from './sus-list.component';

describe('SusListComponent', () => {
  let component: SusListComponent;
  let fixture: ComponentFixture<SusListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SusListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SusListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
