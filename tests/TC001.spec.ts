import {test} from '@playwright/test';
import { general } from '../lib/General';


test('TC001_Login_Logout', async({page})=>{

    //await page.goto("https://sureshitacademy.in/hrms/login.php");

    const obj= new general(page);
    await obj.openApplication();
    await obj.waitStmt();
    await obj.login();
    await obj.waitStmt();
    await obj.logout();
    console.log("TC001 test completed");
})
