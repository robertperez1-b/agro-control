import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroPlagaComponent } from './registro-plaga.component';

describe('RegistroPlagaComponent', () => {
  let component: RegistroPlagaComponent;
  let fixture: ComponentFixture<RegistroPlagaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroPlagaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroPlagaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
