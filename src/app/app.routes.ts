import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {path: "HomeComponent",
        loadChildren:()=> import('./home/home.component').then((m) => m.HomeComponent)

    },
    {path: "ListComponent",
        loadChildren:()=> import('./list/list.component').then((m) => m.ListComponent)

    },
    {path: "StatisticsComponent",
        loadChildren:()=> import('./statistics/statistics.component').then((m) => m.StatisticsComponent)

    },

];
