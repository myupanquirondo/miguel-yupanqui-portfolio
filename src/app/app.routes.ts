import { Routes } from '@angular/router';

import { MainLayout } from './core/layout/main-layout/main-layout';
import { HomePage } from './features/home/pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: HomePage,
        title: 'Inicio | Miguel Yupanqui'
      },
      {
        path: 'sobre-mi',
        loadComponent: () =>
          import('./features/about/pages/about-page/about-page')
            .then(m => m.AboutPage),
        title: 'Sobre mí | Miguel Yupanqui'
      },
      {
        path: 'proyectos',
        loadComponent: () =>
          import('./features/projects/pages/projects-page/projects-page')
            .then(m => m.ProjectsPage),
        title: 'Proyectos | Miguel Yupanqui'
      },
      {
        path: 'contacto',
        loadComponent: () =>
          import('./features/contact/pages/contact-page/contact-page')
            .then(m => m.ContactPage),
        title: 'Contacto | Miguel Yupanqui'
      },
      {
        path: '**',
        loadComponent: () =>
          import('./features/not-found/pages/not-found-page/not-found-page')
            .then(m => m.NotFoundPage),
        title: 'Página no encontrada | Miguel Yupanqui'
      }
    ]
  }
];
