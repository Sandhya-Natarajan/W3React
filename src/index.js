import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Header from './components/Header';
import Content from './components/Content';
import List from './components/List';
import Counter from './components/UseEffects';
import MyForm from './components/Form';
import App from './App';
import Welcome from './Welcome';
import { BrowserRouter } from 'react-router-dom';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
      <BrowserRouter>
      <>

{/*     <Header />
    <Content/>
    <List/>
    <Counter/>
    <MyForm/>
    <App/>
 */}  
<Welcome/>
 </>
 </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
