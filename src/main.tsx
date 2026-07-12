import ReactDOM from 'react-dom/client';
import { store } from './store';
import { Provider } from 'react-redux';
import ConfigProvider from 'antd/es/config-provider/index';
import ptBR from 'antd/es/locale/pt_BR';

import './main.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <ConfigProvider locale={ptBR}>
      <App/>
    </ConfigProvider>
  </Provider>
)
