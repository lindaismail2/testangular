import { TestBed } from '@angular/core/testing';

import { UserLindaIsmailService } from './user-linda-ismail.service';

describe('UserLindaIsmailService', () => {
  let service: UserLindaIsmailService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserLindaIsmailService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
