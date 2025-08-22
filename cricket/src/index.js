import react from 'react';
import reactDOM from 'react-dom/client';
import App from './app';
import { BrowserRouter } from 'react-router-dom';
import { Cartprovider, } from './store/context/usercontext';
const root = reactDOM.createRoot(document.getElementById('root'));
root.render(
<div>
   <BrowserRouter>
   <Cartprovider>
       <App/>
   </Cartprovider>
   </BrowserRouter>

</div>
);