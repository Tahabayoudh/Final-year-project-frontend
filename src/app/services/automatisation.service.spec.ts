import { TestBed } from '@angular/core/testing';

import { AutomatisationService } from './automatisation.service';

describe('AutomatisationService', () => {
  let service: AutomatisationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AutomatisationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
