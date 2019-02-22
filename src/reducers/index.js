import { combineReducers } from 'redux'
import saveSearchTabs from './saveSearchTabs'
import todos from './ph_todos'
import counter from './ph_counter'


export default combineReducers({
    saveSearchTabs,
    todos,
    counter
})