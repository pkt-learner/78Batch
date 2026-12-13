// To provive general re-usable fuction/methods for the whole program

import { global } from "./Global";


export class general extends global{
    
    async openApplication() {
    await this.page.goto(this.url);
    console.log("Application opened");
    }

    async waitStmt(){
        await this.page.waitForTimeout(3000);
        console.log("waited for 3seconds");
    }

    async login(){
        await this.page.locator(this.textbox_loginName).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.waitForTimeout(3000);
        await this.page.locator(this.button_login).click();
        console.log("Login Completed")
    }

    async logout(){
        await this.page.locator(this.link_logout).click();
        console.log("Logout Completed");
    }

    async addEmployee(){
        const frame= this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_empfirstname).fill(this.empfirstname);
        await frame.locator(this.textbox_emplastname).fill(this.emplastname);
        await frame.locator(this.button_save).click();
        console.log("Employee added")

    }

}