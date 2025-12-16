import {AppThunk} from '../../store/store';
import {makeRequest} from '../../api/api';
import {VerifyIdentityDataType} from './types';
import {AxiosResponse} from 'axios';
import {UserType} from '../../../reducers/User/types';
import {createPostRequest} from '../utils';

export const VerifyIdentity = (
  incomingData: VerifyIdentityDataType,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token, data} = getState().user;
    const userData = data as UserType;

    const request = createPostRequest(
      `/patron/${userData?.id}/identity_details/`,
      incomingData,
      {},
      token,
    );

    const response: AxiosResponse<any[]> = await makeRequest<any>(request);
    responseCallback(response);
  };
};

export const IdentifyDocuments = (
  incomingData: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async (dispatch, getState) => {
    const {token, data} = getState().user;
    const userData = data as UserType;
    const isMultipart = true;
    const request = createPostRequest(
      `/patron/${userData?.id}/identity_documents/`,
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
