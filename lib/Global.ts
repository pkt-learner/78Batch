//To provide testdata and webelements/objects related to whole application

import {Page} from '@playwright/test';

export class global {
    constructor(public page: Page){
      this.page = page;
    }
//Test data
    public url: string = "https://sureshitacademy.in/hrms/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";
    public empfirstname: string = "Prashanth"
    public emplastname : string = "Hyd"

//Webelements
    public textbox_loginName= "//input[@name='txtUserName']";
    public textbox_password= "//input[@name='txtPassword']";
    public button_login= "//input[@name='Submit']";
    public link_logout= "//a[text()='Logout']"
    public frame_empinfo= "//iframe[@id='rightMenu']";
    public button_add = "//input[@value='Add']";
    public textbox_empfirstname= "//input[@id='txtEmpFirstName']";
    public textbox_emplastname= "//input[@id='txtEmpLastName']";
    public button_save= "//input[@value='Save']";

}