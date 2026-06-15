import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EliminarRespuesta } from './eliminar-respuesta';

describe('EliminarRespuesta', () => {
  let component: EliminarRespuesta;
  let fixture: ComponentFixture<EliminarRespuesta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarRespuesta],
    }).compileComponents();

    fixture = TestBed.createComponent(EliminarRespuesta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
