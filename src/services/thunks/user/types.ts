export interface GenerateOtpDataType {
  otp_operation: string;
}

export interface ChangeCardStatusDataType {
  card_id: number;
  status: string;
  status_reason_code: string;
}

export interface ChangePasswordDataType {
  password: string;
}

export interface TransactionListResponse {
  pagination: paginationObject;
  results: Array<historyArrayObject>;
}

export interface NotificationListResponse {
  pagination: paginationObject;
  results: Array<notificationArrayObject>;
}

interface paginationObject {
  current_page: number;
  total_pages: number;
  next: string | null;
  previous: null | string;
  total_records: number;
}

interface historyArrayObject {
  id: number;
  name: string;
  external_transaction_reference: string;
  transaction_amount: number;
  transaction_currency: string;
  available_balance: number;
}

interface notificationArrayObject {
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
