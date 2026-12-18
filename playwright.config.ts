import {defineConfig} from "@playwright/test";
export default defineConfig({
 testDir:"./tests/e2e",testMatch:"**/*.e2e.ts",
 use:{baseURL:"http://localhost:3100",browserName:"chromium",viewport:{width:1440,height:1000}},
 webServer:{command:"npm run dev -- --port 3100",url:"http://localhost:3100",reuseExistingServer:false,timeout:120000}
});
