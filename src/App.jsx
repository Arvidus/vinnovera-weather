import React, {Component} from 'react';
import './App.css'

import store from './store';

import {Provider} from "react-redux";
import {Home} from "./components/Home/Home";

class App extends Component {
    render() {
        return (
            <Provider store={store}>
                <div className="App">
                    <Home/>
                </div>
            </Provider>
        );
    }
}

export default App;
