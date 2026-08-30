import * as React from 'react';
import {render,screen,fireEvent} from "@testing-library/react";
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../store/counterSlice';
import ReduxDemo from './ReduxDemo';

const renederWithStore=():void=>{
    const store=configureStore({reducer:{counter:counterReducer}});
    render(
        <Provider store={store}>
            <ReduxDemo description='test description'/>
        </Provider>
    )
}

describe('ReduxDemo',()=>{
    it('should render description prop',()=>{
        renederWithStore();
        expect(screen.getByText('test description')).toBeInTheDocument()
    });

    it('should render initicounter value as  0',()=>{
        renederWithStore();
        expect(screen.getByText('0')).toBeInTheDocument()
    });

    it('should render increment counter on click +',()=>{
        renederWithStore();
        fireEvent.click(screen.getByText('+'))
        expect(screen.getByText('1')).toBeInTheDocument()
    });
     it('should render decrement counter on click -',()=>{
        renederWithStore();
        fireEvent.click(screen.getByText('-'))
        expect(screen.getByText('-1')).toBeInTheDocument()
    });
     it('should render increment counter on click +5',()=>{
        renederWithStore();
        fireEvent.click(screen.getByText('+5'))
        expect(screen.getByText('5')).toBeInTheDocument()
    });
})