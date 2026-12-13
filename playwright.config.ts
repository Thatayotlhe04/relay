import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests/e2e',fullyParallel:false,workers:1,timeout:45000,use:{baseURL:process.env.RELAY_TEST_URL||'http://127.0.0.1:3000',trace:'retain-on-failure',screenshot:'only-on-failure'},reporter:[['list'],['html',{open:'never'}]],projects:[{name:'chromium',use:{browserName:'chromium'}}]});
