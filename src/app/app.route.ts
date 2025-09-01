import { Routes } from "@angular/router";
import { Dashboard } from "./dashboard/dashboard";
import { AppComponent } from "./app.component";


export const routes : Routes = [
    // {
    //     path:'',
    //     component: AppComponent
    // },
    {path:"dashboard", 
    component: Dashboard,
    children:[
        {path:'dashboard/:action', component:Dashboard}
    ]
}
]