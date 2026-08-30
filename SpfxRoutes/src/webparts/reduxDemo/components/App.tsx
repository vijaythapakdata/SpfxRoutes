import * as React from 'react';
import { Provider } from 'react-redux';
// import {store} from './st'
import { store } from '../store/store';
import ReduxDemo from './ReduxDemo';
import { IReduxDemoProps } from './IReduxDemoProps';

const App:React.FC<IReduxDemoProps>=(props)=>{
    return(
        <Provider store={store}>
           <ReduxDemo description={props.description}/> 
        </Provider>
    )
}
export default App;