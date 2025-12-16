import {createGetRequest, createPostRequest, createPutRequest} from '../utils';
import {AppThunk} from '../../store/store';
import {makeRequest} from '../../api/api';
import {
  ChangeCardStatusDataType,
  ChangePasswordDataType,
  GenerateOtpDataType,
  NotificationListResponse,
  TransactionListResponse,
} from './types';
import {AxiosResponse} from 'axios';
import {
  TransactionPaginationDataObject,
  NotificationPaginationDataObject,
  UserType,
  cardDetailArrayObject,
} from '../../../reducers/User/types';
import {
  cardLockUnlock,
  setCardDetails,
  setNotificationsList,
  setNotificationsPaginationData,
  setTransactionsList,
  setTransactionsPaginationData,
} from '../../../reducers/User';

export const GenerateOtp = (
  data: GenerateOtpDataType,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;

    const request = createPostRequest('/patron/generate_otp/', data, {}, token);

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const GetCardPinURI = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const {cardDetailsReducer} = getState().user;
    const request = createGetRequest(
      `/card/${cardDetailsReducer[0].id}/set_pin/`,
      {},
      token,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const ShowClearCardDetails = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const {cardDetailsReducer} = getState().user;
    const request = createGetRequest(
      `/card/${cardDetailsReducer[0].id}/show_clear_card_details/`,
      {},
      token,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const CardDetails = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const {data} = getState().user;
    const newData = data as UserType;
    const request = createGetRequest(
      `/patron/employment/${newData?.employment?.id}/employment_cards/`,
      {},
      token,
    );

    const response: AxiosResponse<any> = await makeRequest<any>(request);
    if (response.status === 200) {
      dispatch(
        cardLockUnlock(
          response?.data?.data[0]?.status === 'ACTIVE' ? false : true,
        ),
      );
      dispatch(setCardDetails(response?.data?.data));

      responseCallback(response);
    } else {
      responseCallback(response);
    }
  };
};

export const changeCardStatus = (
  data: ChangeCardStatusDataType,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;

    const request = createPutRequest(
      '/card/change_card_status/',
      data,
      {},
      token,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const firstTimeActivation = (
  cardId: number,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;

    const request = createPutRequest(
      `/card/${cardId}/activate/`,
      {},
      {},
      token,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const changePassword = (
  data: ChangePasswordDataType,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;

    const request = createPostRequest(
      '/patron/verify_password/',
      data,
      {},
      token,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const getTransactionList = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const {cardDetailsReducer} = getState().user;
    const cardDetails = cardDetailsReducer as Array<cardDetailArrayObject>;
    const request = createGetRequest(
      `/card/${cardDetails[0].id}/transactions/`,
      {},
      token,
    );

    const response: AxiosResponse<TransactionListResponse> =
      await makeRequest<any>(request);
    if (response.status === 200) {
      dispatch(setTransactionsList(response?.data?.results));
      dispatch(setTransactionsPaginationData(response?.data?.pagination));
      responseCallback(response);
    } else {
      responseCallback(response);
    }
  };
};

export const getTransactionListPagination = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const {cardDetailsReducer, transactionsPaginationData, transactionsList} =
      getState().user;
    const cardDetails = cardDetailsReducer as Array<cardDetailArrayObject>;
    const paginationData =
      transactionsPaginationData as TransactionPaginationDataObject;
    const request = createGetRequest(
      `/card/${cardDetails[0].id}/transactions/?page=${
        paginationData.current_page + 1
      }`,
      {},
      token,
    );

    const response: AxiosResponse<TransactionListResponse> =
      await makeRequest<any>(request);
    if (response.status === 200) {
      dispatch(
        setTransactionsList([...transactionsList, ...response.data.results]),
      );
      dispatch(setTransactionsPaginationData(response?.data?.pagination));
      responseCallback(response);
    } else {
      responseCallback(response);
    }
  };
};

export const getTransactionDetails = (
  data: {id: number},
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const request = createGetRequest(
      `/card/transaction/get_transaction_details/?id=${data.id}`,
      {},
      token,
    );

    const response: AxiosResponse<any> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const getTransactionReciept = (
  uuid: string,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const request = createGetRequest(
      `/card/transaction_receipt/get_receipt/?uuid=${uuid}`,
      {},
      token,
    );

    const response: AxiosResponse<any> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const uploadReciept = (
  transactionId: number,
  incomingData: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const isMultipart = true;
    const request = createPostRequest(
      `/card/transaction/${transactionId}/upload_receipt/`,
      incomingData,
      {},
      token,
      {},
      isMultipart,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const getNotifications = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {data, token} = getState().user;
    const userData = data as UserType;
    const request = createGetRequest(
      `/patron/employment/${userData?.employment?.id}/notifications/`,
      {},
      token,
    );

    const response: AxiosResponse<NotificationListResponse> =
      await makeRequest<any>(request);

    if (response.status === 200) {
      dispatch(setNotificationsList(response?.data?.results));
      dispatch(setNotificationsPaginationData(response?.data?.pagination));
      responseCallback(response);
    } else {
      responseCallback(response);
    }
  };
};

export const getNotificationListPagination = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {data, token, notificationsPaginationData, notificationsList} =
      getState().user;
    const userData = data as UserType;
    const paginationData =
      notificationsPaginationData as NotificationPaginationDataObject;

    const request = createGetRequest(
      `/patron/employment/${userData?.employment?.id}/notifications/?page=${
        paginationData?.current_page + 1
      }`,
      {},
      token,
    );

    const response: AxiosResponse<NotificationListResponse> =
      await makeRequest<any>(request);
    if (response.status === 200) {
      dispatch(
        setNotificationsList([...notificationsList, ...response.data.results]),
      );
      dispatch(setNotificationsPaginationData(response?.data?.pagination));
    } else {
      responseCallback(response);
    }
  };
};
