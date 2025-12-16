export interface UserState {
  data: UserType | object |any;
  token: string;
  user:any;
}

interface SelectedLanguageObject {
  label: string;
  value: string;
}
export interface cardDetailArrayObject {
  id: number;
  last_four_digits: string;
  status: string;
  remaining_amount: number;
  currency: string;
  token: cardDetailsTokenObject;
}

interface cardDetailsTokenObject {
  status: string;
  encryption_certificate_id: string;
  encrypted_card: string;
}

interface TransactionListArrayObject {
  id: number;
  name: string;
  external_transaction_reference: string;
  transaction_amount: number;
  transaction_currency: string;
  available_balance: number;
}

interface NotificationListArrayObject {
  card: null;
  consumed: boolean;
  created: string;
  event: string;
  id: number;
  modified: string;
  notification_body: string;
  notification_title: string;
  patron: number;
  screen_name: string;
  target_id: number;
}

export interface TransactionPaginationDataObject {
  current_page: number;
  total_pages: number;
  next: string;
  previous: null;
  total_records: number;
}

export interface NotificationPaginationDataObject {
  current_page: number;
  total_pages: number;
  next: string;
  previous: null;
  total_records: number;
}

interface DepartmentType {
  id: number;
  allocated_limit: number;
  created: string;
  modified: string;
  status: number;
  activate_date: string;
  deactivate_date: string | null;
  deleted_at: string | null;
  name: string;
  organization: number;
}

interface EmploymentType {
  id: number;
  created: string;
  modified: string;
  status: number;
  activate_date: string;
  deactivate_date: string | null;
  deleted_at: string | null;
  designation: string;
  email: string;
  patron: number;
  organization: number;
  department: number;
}

interface ExpenseProfileType {
  status: null;
  activate_date: null;
  deactivate_date: null;
  deleted_at: null;
  name: string;
  assigned_limit: null;
  physical_card: false;
  online_transactions: false;
  physical_transactions: false;
  nfc_qr_payments: false;
  international_transactions: false;
  atm_withdrawal: false;
  allow_atm: false;
  allow_pos: false;
  allow_chip: false;
  allow_magstripe: false;
  allow_chip_fallback: false;
  allow_without_pin: false;
  allow_ecommerce_non_3DS: false;
  allow_ecommerce_3DS: false;
  allow_ecommerce_without_CVV: false;
  allow_account_verification_without_cvv: false;
  allow_quasi_cash: false;
  allow_scheme_account_funding: false;
  allow_scheme_credits: false;
  allow_contactless: false;
  organization: null;
  department: null;
}

export interface UserType {
  id: number;
  department: DepartmentType;
  employment: EmploymentType;
  expense_profile: ExpenseProfileType;
  created: string;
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
  patient:any;
}
