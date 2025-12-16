// reducers.ts

import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {UserState} from './types';

const initialState: UserState = {
  user: {},
  data: {},
  token: '',

};

// reducers -> reduce to a specific state -> changes state
export const userReducer = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, actions: PayloadAction<any>) => {
      if (actions.payload) {
        state.user = actions.payload.user; 
        state.data = actions.payload.data;
        state.token = actions.payload.token;
      }
    },
    
    // cardLockUnlock: (state, actions: PayloadAction<any>) => {
    //   state.isCardLocked = actions.payload;
    // },
    // setCardDetails: (state, actions: PayloadAction<any>) => {
    //   state.cardDetailsReducer = actions.payload;
    // },
    // setTransactionsList: (state, actions: PayloadAction<any>) => {
    //   state.transactionsList = actions.payload;
    // },

    // setNotificationsList: (state, actions: PayloadAction<any>) => {
    //   state.notificationsList = actions.payload;
    // },

    // setTransactionsPaginationData: (state, actions: PayloadAction<any>) => {
    //   state.transactionsPaginationData = actions.payload;
    // },
    // setNotificationsPaginationData: (state, actions: PayloadAction<any>) => {
    //   state.transactionsPaginationData = actions.payload;
    // },
    // setSelectedLanguage: (state, actions: PayloadAction<any>) => {
    //   state.selectedLanguage = actions.payload;
    // },
  },
});

export const {
  // setCardDetails,
  // setTransactionsList,
  // setNotificationsList,
  // setTransactionsPaginationData,
  // setNotificationsPaginationData,
  // cardLockUnlock,
  setUserData,
  // setSelectedLanguage,
} = userReducer.actions;
export default userReducer.reducer;
