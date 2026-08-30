import * as React from 'react';
import styles from './ReduxDemo.module.scss';
import type { IReduxDemoProps } from './IReduxDemoProps';
// import { escape } from '@microsoft/sp-lodash-subset';
import { useAppDispatch,useAppSelector } from '../store/hooks';
import { increment,decrement,incrementByAmount } from '../store/counterSlice';

const ReduxDemo :React.FC<IReduxDemoProps>=(props)=>{
  const count=useAppSelector((state)=>state.counter.value);
  const dipatch=useAppDispatch();
  return(
    <div className={styles.reduxDemo}>
      <div>{props.description}</div>
      <div className={styles.counterValue} >
{count}
      </div>
      <button className={styles.button} onClick={()=>dipatch(decrement())}>-</button>
<button className={styles.button} onClick={()=>dipatch(increment())}>+</button>
<button className={styles.button} onClick={()=>dipatch(incrementByAmount(5))}>+5</button>
    </div>
  )
}
export default ReduxDemo;