import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';


BeforeAll(async function () {
    console.log('Starting test suite...');
});

AfterAll(async function () {
    console.log('Test suite completed!');
});

Before(async function () {
    console.log('Starting scenario...');
});

After(async function (scenario) {
    if (scenario.result.status === Status.FAILED) {
        console.log(`Scenario failed: ${scenario.pickle.name}`);
    }
});
