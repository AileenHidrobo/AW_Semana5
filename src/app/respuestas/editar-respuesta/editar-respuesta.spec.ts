import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarRespuesta } from './editar-respuesta';

describe('EditarRespuesta', () => {
  let component: EditarRespuesta;
  let fixture: ComponentFixture<EditarRespuesta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarRespuesta],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarRespuesta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
