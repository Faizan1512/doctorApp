import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {EnumsType} from './types';
import {
  ENUM_CARD_STATUS,
  ENUM_CARD_STATUS_REASONS,
  ENUM_OPERATORS,
} from '../../services/thunks/typeConstants';

const initialState: EnumsType = {
  operators: [],
  cardStatus: [],
  cardStatusReasons: [],
};

export const enumReducer = createSlice({
  name: 'enum',
  initialState,
  reducers: {
    setEnumData: (state, actions: PayloadAction<any>) => {
      if (actions.payload) {
        switch (actions.payload.type) {
          case ENUM_OPERATORS:
            state.operators = actions.payload.data.operators;
            break;
          case ENUM_CARD_STATUS:
            state.cardStatus = actions.payload.data.card_status;
            break;
          case ENUM_CARD_STATUS_REASONS:
            state.cardStatusReasons = actions.payload.data.card_status_reasons;
            break;

          default:
            break;
        }
      }
    },
  },
});

export const {setEnumData} = enumReducer.actions;
export default enumReducer.reducer;
