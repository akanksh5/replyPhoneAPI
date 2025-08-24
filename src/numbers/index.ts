// types go here

export interface NumberResponse {
  id: string;              // uuid from `id`
  phoneNumber: string;     // varchar(20)
  status: boolean;         // boolean
  email:string;
}

export interface NumberRequest {
  phoneNumber: string;
  status?: boolean; // optional, defaults to true
  email:string;
}

export interface NumberCreateData{
  phoneNumber:string;
  email?:string;
  status?:boolean;
}

export interface NewNumberResponse{
  id:string;
  phoneNumber:string;
  status:boolean;
  email:string;
}

