// reducers.ts

import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import { UserType } from './types';
import AsyncStorage from '@react-native-async-storage/async-storage';
export interface DoctorState {
  user: UserType | null;
  token: string | null;
}

const initialState: DoctorState = {
  user: null,
  token: null,
};

export const doctorReducer = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    setDoctorData: (state, action: PayloadAction<{ user: UserType; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logoutDoctor: (state) => {
      state.user = null;
      state.token = null;
      AsyncStorage.removeItem('token');
    },
  },
});
export const {

  setDoctorData,

} = doctorReducer.actions;
export default doctorReducer.reducer;
