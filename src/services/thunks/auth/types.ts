export interface User {
  id: number;
  title: string;
}

export interface SignUpDataType {
  phone: string;
  operator: string | undefined;
}

export interface ForgotPasswordDataType {
  phone: string;
}

export interface SignUpResponse {
  status: number;
  data?: {data: {otp_identifier: string}; message: string};
}

export interface VerifyOtpDataType {
  otp_code: string;
  otp_identifier: string | undefined;
}

export interface CreatePasswordDataType {
  password: string;
  password_confirmation: string;
  origin_platform: string;
  password_identifier: string | undefined;
}
export interface LoginDataType {
  password: string;
  // device_token?: string;
  cnic:string;
}

export interface LoginResponseType {
  refresh: string;
  access: string;
  user: {
    id: number;
    department: {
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
    };
    employment: {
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
    };
    card_details: {
      id: number;
      created: string;
      modified: string;
      status: number;
      activate_date: string;
      deactivate_date: string | null;
      deleted_at: string | null;
      minimum_balance_limit: number;
      maximum_balance_limit: number;
      utilized_limit: number;
      unutilized_limit: number;
      allocated_limit: number;
      unallocated_limit: number;
      allow_atm_withdraws: boolean;
      allow_pos_transaction: boolean;
      allow_chip_transaction: boolean;
      allow_magnetic_stripe_transaction: boolean;
      allow_chip_fallback: boolean;
      allow_transaction_without_pin: boolean;
      allow_ecommerce_non_3ds_transaction: boolean;
      allow_ecommerce_3ds_transaction: boolean;
      allow_ecommerce_without_cvv_transaction: boolean;
      allow_account_verification_without_cvv_transaction: boolean;
      allow_quasi_cash_transaction: boolean;
      allow_scheme_account_funding_transaction: boolean;
      allow_scheme_credits_transaction: boolean;
      allow_contactless_transaction: boolean;
      patron_card: number;
      source_id: number;
    };
    expense_profile: {
      id: number;
      created: string;
      modified: string;
      status: number;
      activate_date: string;
      deactivate_date: string | null;
      deleted_at: string | null;
      name: string;
      assigned_limit: number;
      physical_card: boolean;
      online_transactions: boolean;
      physical_transactions: boolean;
      nfc_qr_payments: boolean;
      international_transactions: boolean;
      atm_withdrawal: boolean;
      allow_atm: boolean;
      allow_pos: boolean;
      allow_chip: boolean;
      allow_magstripe: boolean;
      allow_chip_fallback: boolean;
      allow_without_pin: boolean;
      allow_ecommerce_non_3DS: boolean;
      allow_ecommerce_3DS: boolean;
      allow_ecommerce_without_CVV: boolean;
      allow_account_verification_without_cvv: boolean;
      allow_quasi_cash: boolean;
      allow_scheme_account_funding: boolean;
      allow_scheme_credits: boolean;
      allow_contactless: boolean;
      organization: number;
      department: number;
    };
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
  };
}
