import {createStore} from 'redux';
import todoReducer from './Reducer/TodoReducer'

let store=createStore(todoReducer);

export default store;