import { createMemoryHistory, createRouter } from 'vue-router';
import { defineComponent } from 'vue';

const internalRouter = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: defineComponent({ name: 'Home' }),
    },
    {
      path: '/test',
      name: 'Test',
      component: defineComponent({ name: 'Test' }),
    },
    {
      path: '/level-1',
      name: 'Level 1',
      component: defineComponent({ name: 'Level1' }),
      children: [
        {
          path: 'level-2',
          name: 'Level 2',
          component: defineComponent({ name: 'Level2' }),
          children: [
            {
              path: '1234-5678-90',
              name: 'Level 3',
              component: defineComponent({ name: 'Level3' }),
            },
          ],
        },
      ],
    },
    {
      path: '/navigation',
      name: 'Nav',
      component: defineComponent({ name: 'Nav' }),
      children: [
        {
          path: 'menu',
          name: 'Menu',
          component: defineComponent({ name: 'Menu' }),
        },
        {
          path: 'mobile-menu',
          name: 'Mobile menu',
          component: defineComponent({ name: 'MobileMenu' }),
        },
        {
          path: 'link',
          name: 'Link',
          component: defineComponent({ name: 'Link' }),
        },
      ],
    },
  ],
});

export const router = internalRouter;
