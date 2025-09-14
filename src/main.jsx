import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import store from './Redux/Store.jsx';
import { Provider } from 'react-redux'; // Redux ka Provider import karo
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}> {/* Redux store ko provide kar rahe hain */}
        <App />
      </Provider>

    </BrowserRouter>
  </React.StrictMode>
);