import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistorialPlagasComponent } from './historial-plagas.component';

describe('HistorialPlagasComponent', () => {
  let component: HistorialPlagasComponent;
  let fixture: ComponentFixture<HistorialPlagasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistorialPlagasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistorialPlagasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
