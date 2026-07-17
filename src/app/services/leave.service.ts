import {Injectable}
from '@angular/core';

import {
HttpClient
}
from '@angular/common/http';


import {
Observable
}
from 'rxjs';


import {environment}
from '../../environments/environment';


import {
LeaveRequest
}
from '../models/leave.model';



@Injectable({
providedIn:'root'
})

export class LeaveService{


private api=
environment.api.leaveApi;



constructor(
private http:HttpClient
){}



submit(
request:LeaveRequest
):Observable<any>{


return this.http.post(

`${this.api}/leave`,

request

);


}



getMyLeaves(){

return this.http.get<LeaveRequest[]>(

`${this.api}/leave/mine`

);


}


}