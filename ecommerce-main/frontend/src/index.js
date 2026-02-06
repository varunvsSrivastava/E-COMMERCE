import React from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios';
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import store from './redux/store';

axios.defaults.baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8081';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </Provider>
);
