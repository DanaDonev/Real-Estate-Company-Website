import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Public pages
    { path: '/', name: 'home', component: HomeView, meta: { overlayHeader: true } },
    { path: '/buildings', name: 'buildings', component: () => import('../views/BuildingsView.vue') },
    { path: '/buildings/:slug', name: 'building', component: () => import('../views/BuildingView.vue') },
    { path: '/apartments', name: 'apartments', component: () => import('../views/ApartmentsView.vue') },
    { path: '/apartments/:id', name: 'apartment', component: () => import('../views/ApartmentView.vue') },
    { path: '/contact', name: 'contact', component: () => import('../views/ContactView.vue') },
    // Sign in, sign up and forgot password (split screen with the photo)
    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
    { path: '/signup', name: 'signup', component: () => import('../views/SignupView.vue') },
    { path: '/forgot-password', name: 'forgot-password', component: () => import('../views/ForgotPasswordView.vue') },

    // Logged-in user (login check added later)
    { path: '/account', redirect: '/account/properties' },
    { path: '/account/properties', name: 'my-properties', component: () => import('../views/account/MyPropertiesView.vue') },
    { path: '/account/appointments', name: 'my-appointments', component: () => import('../views/account/MyAppointmentsView.vue') },
    { path: '/account/notifications', name: 'notifications', component: () => import('../views/account/NotificationsView.vue') },
    { path: '/account/profile', name: 'profile', component: () => import('../views/account/ProfileView.vue') },
    { path: '/account/settings', name: 'settings', component: () => import('../views/account/SettingsView.vue') },

    // Administrator (admin check added later)
    { path: '/admin', name: 'admin', component: () => import('../views/admin/AdminView.vue') },

    // Any other address
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

export default router
