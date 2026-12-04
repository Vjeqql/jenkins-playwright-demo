import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

 await page.goto ('https://www.wikipedia.org/');
 const english = page.locator('//a[@id="js-link-box-en"]');
 await expect(english).toBeVisible();
 await page.getByRole('link' , { name: 'English' }).click();


 const createAccount = page.locator('//li[@id="pt-createaccount-2"]');
 await expect(createAccount).toBeVisible();
 
 await createAccount.click();
 await expect(page).toHaveURL(/CreateAccount/);

 const userName = page.locator('//input[@id = "wpName2"]');
 const passWord = page.locator('//input[@id = "wpPassword2" ]');
 const confPass = page.locator('//input[@id = "wpRetype"]');
 const email = page.locator('//input[@id = "wpEmail"]');

 await userName.pressSequentially('Vjeqql', { delay: 200 } )
 await passWord.pressSequentially('07101906' , {delay: 200} )
 await confPass.pressSequentially('07101906' , { delay: 200 } )
 await email.pressSequentially('smillvlad@gmail.com' , { delay: 200 } )

 await expect(userName).toHaveValue('Vjeqql')
 await expect(passWord).toHaveValue('07101906')
 await expect(confPass).toHaveValue('07101906')
 await expect(email).toHaveValue('smillvlad@gmail.com')
})