# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Routes / Route / BrowserRoutes

Think of it like electricity ⚡:

Component:	       Role:

<BrowserRouter>	   Power source
<Routes>	       Circuit
<Route>	           Light bulbs

No power source → nothing works.

## Axios

Axios is a promise-based JavaScript library used to make HTTP requests from the browser or Node.js. In a React project, it is commonly used to communicate with a backend API, for example to fetch or send data. Axios simplifies these operations by automatically parsing JSON responses, handling errors, and allowing easy configuration of headers and request options.

It is preferred over the native fetch() API in many cases because it provides cleaner syntax, better error handling, and convenient features like request cancellation and interceptors. In React, Axios is often used inside useEffect hooks or event handlers to update component state with data from the server.

Example usage in React:

useEffect(() => {
    axios.get('http://localhost:8080/api/destination/')
         .then(res => setDestinations(res.data));
}, []);


Here, Axios fetches data from the API, and the response is used to update the component’s state.