import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import App from './App';
import './index.css';

// Importing the form components
import Form1 from './components/1-simple-form';
import Form2 from './components/2-with-react-hook-form';
import Form3 from './components/3-react-hook-form-with-zod';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // Catch-all error boundary for routing failures
    errorElement: (
      <div style={{ color: '#ff6b6b', padding: '2rem', textAlign: 'center' }}>
        <h2>Something went wrong.</h2>
        <p>Please refresh the page or try again later.</p>
      </div>
    ),
    children: [
      { index: true, element: <Form1 /> },
      { path: "form1", element: <Form1 /> },
      { path: "form2", element: <Form2 /> },
      { path: "form3", element: <Form3 /> },
    ],
  }
]);

const rootElement = document.getElementById('root');

// Strict null check required by TypeScript
if (!rootElement) {
  throw new Error("Failed to find the root element. Ensure there is a <div id='root'></div> in your index.html");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);