import {createGetRequest, createPatchRequest, createPostRequest} from '../utils';
import {AppThunk} from '../../store/store';
import {makeRequest} from '../../api/api';
import {AxiosResponse} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  LoginDataType,
} from './types';
import { setUserData} from '../../../reducers/User';
import { useDispatch } from '../../store/store';
import { setDoctorData } from '../../../reducers/Doctor';


export const LoginDoctor = (data: LoginDataType, responseCallback: (response: any) => void): AppThunk => {
  return async dispatch => {
    const request = createPostRequest('/doctor/auth/login', data);
    const response: AxiosResponse<any> = await makeRequest<any>(request);
if (response.status === 200) {
        const token = response.data.token;
        const doctorData = response.data.doctor; 
        await AsyncStorage.setItem("token", token);
        console.log("token",token)
                console.log("doctorData",doctorData)

        dispatch(
          setDoctorData({
            user: doctorData,
            token: token,
          })
        );

        console.log("Login successful:", token, doctorData);

        responseCallback(response);
      }else {
      responseCallback(response);
    }
  };
};

export const registerDoctor = (
  data: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    console.log("DATTTAAA",data)
    const request = createPostRequest('/doctor/auth/register', data);
    const response: AxiosResponse<any> = await makeRequest<any>(request);
    console.log("CHALOOO",response.data)
    responseCallback(response);
  };
};

export const getPatient = (
  id:string,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    const request = createGetRequest(`/patient/auth/${id}`);
    const response: AxiosResponse<any> = await makeRequest<any>(request);
     if (response.status === 200) {

      // dispatch(
      //   setPatientData({
      //     data: response.data.patient,
      //   })
      // );

      responseCallback(response);
    } else {
      responseCallback(response);
    }
  };
};

export const getAllDoctor = (
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    const request = createGetRequest(`/doctor/auth/`);
    const response: AxiosResponse<any> = await makeRequest<any>(request);
     if (response.status === 200) {
      responseCallback(response);
    } else {
      responseCallback(response);
    }
  };
};
export const bookAppointment = (
  data: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    console.log("DATTTAAA",data)
    const request = createPostRequest('/appointment/bookapointment', data);
    const response: AxiosResponse<any> = await makeRequest<any>(request);
    console.log("appointment",response.data)
    responseCallback(response);
  };
};
export const getDoctorAvailbleSlot = (
  doctorId: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    try {
      const request = createGetRequest(`/slots?doctorId=${doctorId}`);
      const response: AxiosResponse<any> = await makeRequest<any>(request);
      responseCallback(response);
    } catch (error) {
      console.error("Error fetching slots", error);
    }
  };
};
export const getAppointment = (
  doctorId: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    try {
      const request = createGetRequest(`/appointment?doctorId=${doctorId}`);
      const response: AxiosResponse<any> = await makeRequest<any>(request);
      responseCallback(response);
    } catch (error) {
      console.error("Error fetching appointments", error);
    }
  };
};
export const approveAppointment = (
  appointmentId: string,
  responseCallback?: (response: any) => void
): AppThunk => {
  return async () => {
    try {
      const request = createPatchRequest(
        `/appointment/approve/${appointmentId}`,
        {} // 👈 REQUIRED (empty body)
      );

      const response: AxiosResponse<any> = await makeRequest(request);
      responseCallback?.(response);
    } catch (error) {
      console.error("Error approving appointment", error);
    }
  };
};

export const declineAppointment = (
  appointmentId: string,
  responseCallback?: (response: any) => void
): AppThunk => {
  return async () => {
    try {
      const request = createPatchRequest(
        `/appointment/decline/${appointmentId}`,
        {} // 👈 REQUIRED
      );

      const response: AxiosResponse<any> = await makeRequest(request);
      responseCallback?.(response);
    } catch (error) {
      console.error("Error declining appointment", error);
    }
  };
};

export const createDoctorSlots = (
  data: object,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    try {
      const request = createPostRequest(`/slots/range`, data);
      const response: AxiosResponse<any> = await makeRequest<any>(request);
      console.log("SLOTSSSS")
      responseCallback(response);
    } catch (error) {
      console.error("Error creating slots", error);
    }
  };
};


export const getSlot = (
  doctorId: any,
  responseCallback: (response: any) => void,
): AppThunk => {
  return async dispatch => {
    try {
      const request = createGetRequest(`/slots?doctorId=${doctorId}`);
      const response: AxiosResponse<any> = await makeRequest<any>(request);
      responseCallback(response);
    } catch (error) {
      console.error("Error fetching slots", error);
    }
  };
};