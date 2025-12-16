export interface DoctorState {
  data: UserType | object;
  token:string,
  doctor: any,

 
}



export interface UserType {
  id: number;
 
  modified: string;
  status: number;
  activate_date: string;
  deactivate_date: string | null;
  deleted_at: string | null;
  name: string;
  employee_id: string;
  identification_number: string;
  identification_type: string;
  mobile_number: string;
  otp_sent_at: string;
  sms_otp_verified_at: string;
  email_otp_verified_at: string | null;
  mobile_operator: string | null;
  maiden_name: string | null;
  date_of_birth: string | null;
  cnic_number: string | null;
  user: number;
}
