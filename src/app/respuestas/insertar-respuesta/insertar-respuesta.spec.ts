import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertarRespuesta } from './insertar-respuesta';

describe('InsertarRespuesta', () => {
  let component: InsertarRespuesta;
  let fixture: ComponentFixture<InsertarRespuesta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsertarRespuesta],
    }).compileComponents();

    fixture = TestBed.createComponent(InsertarRespuesta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
