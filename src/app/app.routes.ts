import { Routes } from '@angular/router';
import { Home } from './shared/component/home/home';
import { PostDashboard } from './shared/component/post-dashboard/post-dashboard';
import { PostForm } from './shared/component/post-form/post-form';
import { PostDetails } from './shared/component/post-details/post-details';

export const routes: Routes = [
    {
        path:'',
        component:PostDashboard
    },
    {
        path : 'posts',
        component:PostDashboard
    },
    {
        path : 'posts/add',
        component : PostForm
    },
    {
        path : 'posts/:id',
        component :PostDetails
    },
    {
        path : 'posts/:id/edit',
        component : PostForm
    }
];
