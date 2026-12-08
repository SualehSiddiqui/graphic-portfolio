import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Provider } from 'react-redux';
import store from "./Store/store.js";

import {
  AuthLayout, AntiScreenshot,
  CursorTrail,
  AdminLayout,
} from "./components";

//Pages
import {
  Home,
  Portfolio,
  Policies,
  Testimonials,
  ManageTestimonials,
  AdminLogin
} from "./Pages/index.js";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route path="/" element={<AuthLayout><Home /></AuthLayout>} />
      <Route path="/portfolio" element={<AuthLayout><Portfolio /></AuthLayout>} />
      <Route path="/policies" element={<AuthLayout><Policies /></AuthLayout>} />
      <Route path="/testimonial" element={<AuthLayout><Testimonials /></AuthLayout>} />
      <Route
        path="/admin/login"
        element={
          <AdminLogin />
        }
      />
      <Route
        path="/admin/testimonials"
        element={
          <AdminLayout>
            <ManageTestimonials />
          </AdminLayout>
        }
      />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
      {/* <AntiScreenshot /> */}
      <CursorTrail />
    </Provider>
  </StrictMode>,
)