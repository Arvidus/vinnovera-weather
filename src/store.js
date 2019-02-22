import reducer from './reducers/index'
import {createStore} from "redux";

    const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());

    console.log(store.getState());

    store.subscribe(() => {
        console.log("cartStore changed " + store.getState())
    });

export default store;