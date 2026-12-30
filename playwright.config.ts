
import { defineConfig } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: false,

    retries: 0,

    workers: 1,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {
        baseURL: 'https://restful-booker.herokuapp.com',

        extraHTTPHeaders: {
            Accept: 'application/json'
        },

        trace: 'retain-on-failure'
    },

    timeout: 30000,

    expect: {
        timeout: 5000
    }

});
