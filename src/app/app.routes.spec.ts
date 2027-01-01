import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';

describe('App routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)]
    });

    harness = await RouterTestingHarness.create();
  });

  const routeCases = [
    { url: '/', selector: 'app-home-page' },
    { url: '/sobre-mi', selector: 'app-about-page' },
    { url: '/proyectos', selector: 'app-projects-page' },
    { url: '/contacto', selector: 'app-contact-page' },
    { url: '/ruta-inexistente', selector: 'app-not-found-page' }
  ];

  for (const { url, selector } of routeCases) {
    it(`should render the correct page for ${url}`, async () => {
      await harness.navigateByUrl(url);

      expect(
        harness.routeNativeElement?.querySelector(selector)
      ).toBeTruthy();
    });
  }
});
