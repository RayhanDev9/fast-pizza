import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import Home from './ui/Home';
import Error from './ui/Error';
import Menu, { loader as menuLoader } from './features/menu/Menu';
import Cart from './features/cart/Cart';
import CreateOrder, {
  action as createOrderAction,
} from './features/order/CreateOrder';
import Order, { loader as orderLoader } from './features/order/Order';
import { action as updateOrderAction } from './features/order/UpdateOrder';
import AppLayout from './ui/AppLayout';

const router = createBrowserRouter(
  [
    {
      path: '/', // 1. TAMBAHKAN INI: Definisi path untuk layout utama
      element: <AppLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true, // 2. (Opsional tapi lebih baik): Gunakan index: true untuk rute default halaman utama
          element: <Home />,
        },
        {
          path: '/menu', // Perhatikan bahwa slash di depan tetap digunakan, atau dihapus juga bisa (menu)
          element: <Menu />,
          loader: menuLoader,
          errorElement: <Error />,
        },
        { path: '/cart', element: <Cart /> },
        {
          path: '/order/new',
          element: <CreateOrder />,
          action: createOrderAction,
        },
        {
          path: '/order/:orderId',
          element: <Order />,
          loader: orderLoader,
          errorElement: <Error />,
          action: updateOrderAction,
        },
      ],
    },
  ],
  {
    basename: '/fast-react-pizza', // 3. HAPUS GARIS MIRING DI AKHIR: Ubah menjadi seperti ini
  }
);
function App() {
  return <RouterProvider router={router} />;
}

export default App;
