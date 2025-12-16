import {createGetRequest} from '../utils';
import {AppThunk} from '../../store/store';
import {makeRequest} from '../../api/api';
import {AxiosResponse} from 'axios';
import {
  ENUM_CARD_STATUS,
  ENUM_CARD_STATUS_REASONS,
  ENUM_OPERATORS,
} from '../typeConstants';
import {setEnumData} from '../../../reducers/Enums';

export const GetOperators = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    const request = createGetRequest('/common/enum/get_operators/');

    const response: AxiosResponse<any> = await makeRequest<any>(request);

    if (response.status === 200) {
      responseCallback(response);
      dispatch(
        setEnumData({
          data: response?.data?.data,
          type: ENUM_OPERATORS,
        }),
      );
    } else {
      responseCallback(response);
    }
  };
};

export const GetCardStatus = (
  cardCurrentStatus: string,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const request = createGetRequest(
      `/common/auth_enum/get_card_status/?current_status=${cardCurrentStatus}`,
      {},
      token,
    );

    const response: AxiosResponse<any> = await makeRequest<any>(request);

    if (response.status === 200) {
      responseCallback(response);
      dispatch(
        setEnumData({
          data: response?.data?.data,
          type: ENUM_CARD_STATUS,
        }),
      );
    } else {
      responseCallback(response);
    }
  };
};

export const GetCardStatusReasons = (
  cardCurrentStatus: string,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token} = getState().user;
    const request = createGetRequest(
      `/common/auth_enum/get_card_reason_codes/?current_status=${cardCurrentStatus}`,
      {},
      token,
    );

    const response: AxiosResponse<any> = await makeRequest<any>(request);

    if (response.status === 200) {
      responseCallback(response);
      dispatch(
        setEnumData({
          data: response?.data?.data,
          type: ENUM_CARD_STATUS_REASONS,
        }),
      );
    } else {
      responseCallback(response);
    }
  };
};
