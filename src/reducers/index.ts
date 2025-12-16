import {combineReducers} from 'redux';
import User from './User';
import Enums from './Enums';
import Doctor from "./Doctor"
const rootReducer = combineReducers({
  user: User,
  enums: Enums,
  doctor:Doctor
});

export default rootReducer;
