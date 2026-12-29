import { Routes } from '@angular/router';

import { AnalyticsComponent } from './components/analytics/analytics.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { SensorDetailComponent } from './components/sensor-detail/sensor-detail.component';
import { SettingsComponent } from './components/settings/settings.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent, title: 'Акустична варта — Дашборд' },
    { path: 'analytics', component: AnalyticsComponent, title: 'Акустична варта — Аналітика' },
    { path: 'settings', component: SettingsComponent, title: 'Акустична варта — Налаштування' },
    { path: 'sensors/:id', component: SensorDetailComponent, title: 'Акустична варта — Датчик' },
    { path: '**', component: NotFoundComponent, title: '404 — Сторінку не знайдено' },
];
