import {test} from '@playwright/test'
import { general } from '../lib/General'

test('TC002_Add_Employee Details', async({page})=>{

    let obj= new general(page);
    await obj.openApplication();
    await obj.waitStmt();
    await obj.login();
    await obj.waitStmt();
    await obj.addEmployee();
    await obj.waitStmt();
    await obj.logout();
})