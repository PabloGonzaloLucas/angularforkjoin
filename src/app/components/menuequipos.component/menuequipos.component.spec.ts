import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuequiposComponent } from './menuequipos.component';

describe('MenuequiposComponent', () => {
  let component: MenuequiposComponent;
  let fixture: ComponentFixture<MenuequiposComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MenuequiposComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuequiposComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
