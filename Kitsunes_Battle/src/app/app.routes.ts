import { Routes } from '@angular/router';
import { Liste } from './liste/liste';
import { Detail } from './detail/detail';
import { Ajout } from './ajout/ajout';
import { Introuvable } from './introuvable/introuvable';
import { Bataille } from './bataille/bataille';
import { Navbar } from './navbar/navbar';

export const routes: Routes = [
    { path: '',
    redirectTo: '/liste',
    pathMatch: 'full' 
    },
    { path: 'liste',
    component: Liste 
    },
    { path: 'kitsunes',
    component:Detail 
    },
    { path: 'ajout',
    component: Ajout 
    },
    { path: 'bataille',
    component: Bataille
    },
    { path: 'introuvable', 
    component: Introuvable 
    },
    { path: '**', 
    redirectTo: '/introuvable',
    pathMatch:'full' 
    }
];
