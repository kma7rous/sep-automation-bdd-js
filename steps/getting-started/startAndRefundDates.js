import { Given, Then, When } from "@cucumber/cucumber";
import { expect} from "@playwright/test";
import { startApplicationPage, page } from "../../globalPagesSetup.js";
import { productInfo } from "../../utilities/qa-data-reader.js";

Given('user is on the enrollment page', async function () {
    await startApplicationPage.login();

    
});
Then('the program start date is displayed', async function () {
    await expect(startApplicationPage.programStartDate).toBeVisible();
});

Then('the program refund date is displayed', async function () {
    await expect(startApplicationPage.programRefundDate).toBeVisible();
});

Then('the displayed start date is correct', async function () {
    const ACTUAL_START_DATE = await startApplicationPage.getProgramStartDate().innerText();
    const EXPECTED_START_DATE = productInfo.startDate;
    console.log(ACTUAL_START_DATE);
    console.log(EXPECTED_START_DATE);
    await expect(ACTUAL_START_DATE).toEqual(EXPECTED_START_DATE);
});

Then('the displayed refund date is correct', async function () {
    const ACTUAL_REFUND_DATE = await startApplicationPage.getProgramRefundDate().innerText();
    const EXPECTED_REFUND_DATE = productInfo.refundDate;
    console.log(ACTUAL_REFUND_DATE);
    console.log(EXPECTED_REFUND_DATE);
    await expect(ACTUAL_REFUND_DATE).toEqual(EXPECTED_REFUND_DATE);
});
