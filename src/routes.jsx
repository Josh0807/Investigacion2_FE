
import RootLayout from './Components/RootLayout.jsx'
import HomePage from './Pages/HomePage.jsx'
import UsersPage from './Pages/UsersPage.jsx'
import LoginPage from './Pages/LoginPage.jsx'
import PrivateRoute from './Components/PrivateRoute.jsx'

import {
  createRootRoute,
  createRoute,
  createRouter,
  createBrowserHistory,
} from '@tanstack/react-router'

const rootRoute = createRootRoute({
  component: RootLayout,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/users',
  component: () => (
    <PrivateRoute requiredRole="admin">
      <UsersPage />
    </PrivateRoute>
  ),
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const routeTree = rootRoute.addChildren([
  homeRoute,
  usersRoute,
  loginRoute,
])

const router = createRouter({
  routeTree,
  history: createBrowserHistory(),
})

export default router
