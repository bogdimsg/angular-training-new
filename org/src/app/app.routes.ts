import { Route } from '@angular/router';
import { Description } from '../containers/description/description';
import { HomePage } from '../containers/home-page/home-page';

export const appRoutes: Route[] = [
    {
        path: "",
        component: HomePage
    },
    {
        path: ":id",
        component: Description
    }
];
