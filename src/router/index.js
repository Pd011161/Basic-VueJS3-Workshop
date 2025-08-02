import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/frontend/Home.vue'
import About from '@/views/frontend/About.vue'
import FrontendLayout from '@/layouts/Frontend.vue'
import Contact from '@/views/frontend/Contact.vue'
import Services from '@/views/frontend/Services.vue'
import ForgotPassword from '@/views/frontend/ForgotPassword.vue'
import Login from '@/views/frontend/Login.vue'
import Register from '@/views/frontend/Register.vue'
import Portfolio from '@/views/frontend/Portfolio.vue'  


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Frontend Routes
    {
      path: '/',
      name: 'Frontend',
      component: FrontendLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: Home,
          meta: {
            title: 'Home',
            description: 'Welcome to our CRM application. Manage your customer relationships effectively.'
          }
        },
        {
          path: 'about',
          name: 'about',
          component: About,
          meta: {
            title: 'About',
            description: 'Learn more about our CRM application and its features.'
          }
        },
        {
          path: 'contact',
          name: 'contact',
          component: Contact,
          meta: {
            title: 'Contact',
            description: 'Get in touch with us for any inquiries or support.'
          }
        },
        {
          path: 'services',
          name: 'services',
          component: Services,
          meta: {
            title: 'Services',
            description: 'Explore the services we offer to help you manage your customer relationships.'
          }
        },
        {
          path: 'forgotpassword',
          name: 'forgotpassword',
          component: ForgotPassword,
          meta: {
            title: 'Forgot Password',
            description: 'Reset your password to regain access to your account.'
          }
        },
        {
          path: 'login',
          name: 'login',
          component: Login,
          meta: {
            title: 'Login',
            description: 'Log in to your account to access the CRM features.'
          } 
        },
        {
          path: 'register',
          name: 'register',
          component: Register,
          meta: {
            title: 'Register',
            description: 'Create a new account to start using the CRM features.'
          } 
        },
        {
          path: 'portfolio',
          name: 'portfolio',
          component: Portfolio,
          meta: {
            title: 'Portfolio',
            description: 'View your portfolio and manage your projects effectively.'
          }
        }
      ]
    }
  ],
}) 

export default router
