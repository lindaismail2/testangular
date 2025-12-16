import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListLindaIsmailComponent } from './user-list-linda-ismail.component';

describe('UserListLindaIsmailComponent', () => {
  let component: UserListLindaIsmailComponent;
  let fixture: ComponentFixture<UserListLindaIsmailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListLindaIsmailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListLindaIsmailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
