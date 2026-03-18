import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { hireStore } from './redux/store.ts';
import { Provider } from 'react-redux';

createRoot(document.getElementById("root")!).render(
<Provider store={hireStore}><App /></Provider>


);
