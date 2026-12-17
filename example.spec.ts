
import { test, expect, Page } from '@playwright/test';
import { testConfig } from '../testconfig';
import { login } from '../modules/login';
import { loadModule } from '../modules/loadmodule';
import { traceOutput } from '../modules/traceoutput';
import { coreAddress } from '../modules/coreaddress';
import { debug } from '../modules/debug';
import { fileAddress } from '../modules/fileaddress';
import { TraceOptions } from '../modules/traceoptions';
import { signof } from '../modules/signof';
test('Login and trace DFSA23', async ({ page }) => {

  test.setTimeout(300000);
//login

  await login(page);
  await page.waitForTimeout(2000);
  await loadModule(page);
  await page.waitForTimeout(2000);
  // const selectedProgram = await loadModule(page);

await debug(page);


  await page.getByRole('button', {
    name: 'Run',
    exact: true
  }).click();

 
  await traceOutput(page);
//  await loadModule(page);
  await coreAddress(page, 'vikram');
  await page.waitForTimeout(2000);
  await fileAddress(page);
  await TraceOptions(page);
  await page.waitForTimeout(2000);
  await signof(page);

});

