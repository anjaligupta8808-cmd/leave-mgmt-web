import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";

@Injectable({
providedIn:'root'
})

export class ApprovalService{
api = environment.api.approvalApi;
constructor(
private http:HttpClient
){}

pending(){
return this.http.get(
`${this.api}/pending`);

}

approve(id:string){
return this.http.post(
`${this.api}/approve`,
{leaveId:id}
);
}
}