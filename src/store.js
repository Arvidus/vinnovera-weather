import reducer from './reducers/index'
import {createStore} from "redux";

    const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());

    store.dispatch({
        type: 'ADD_TODO',
        text: 'Use Redux'
    });

    store.dispatch({
        type: 'ADD_TODO',
        text: 'Just do it!'
    });

    console.log(store.getState());

    store.subscribe(() => {
        console.log("cartStore changed " + store.getState())
    });

export default store;