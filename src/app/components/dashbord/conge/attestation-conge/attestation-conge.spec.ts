import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttestationConge } from './attestation-conge';

describe('AttestationConge', () => {
  let component: AttestationConge;
  let fixture: ComponentFixture<AttestationConge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttestationConge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttestationConge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
