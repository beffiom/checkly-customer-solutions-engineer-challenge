import { defineConfig } from 'checkly'
import { onCallEmail } from './__checks__/alert-channels'
import { localDemoLocation } from './__checks__/private-location'

/**
 * See https://www.checklyhq.com/docs/cli/project-structure/
 */
const config = defineConfig({
  /* A human friendly name for your project */
  projectName: 'opentelemetry-demo',
  /** A logical ID that needs to be unique across your Checkly account,
  * See https://www.checklyhq.com/docs/cli/constructs/ to learn more about logical IDs.
  */
  logicalId: 'opentelemetry-demo',
  /* Sets default values for Checks */
  checks: {
    /* A default for how often your Check should run in minutes */
    frequency: 10,
    /* baseURL points at localhost, which public locations can't reach, so checks run only
     * via the Checkly Agent private location on this machine. */
    privateLocations: [localDemoLocation],
    /* Alert channels applied to every Check by default, unless overridden per Check */
    alertChannels: [onCallEmail],
    /** The Checkly Runtime identifier, determining npm packages and the Node.js version available at runtime.
     * See https://www.checklyhq.com/docs/cli/npm-packages/
     */
    runtimeId: '2026.04',
    /* A glob pattern that matches the Checks inside your repo, see https://www.checklyhq.com/docs/constructs/including-checks/#checks-checkmatch */
    checkMatch: '**/__checks__/**/*.check.ts',
    /* Global configuration option for Browser and Multistep checks. See https://www.checklyhq.com/docs/browser-checks/playwright-test/#global-configuration */
    playwrightConfig: {
      timeout: 30000,
      use: {
        /* Resolved by the Checkly Agent container on the opentelemetry-demo compose network.
         * The app is still reachable at http://localhost:8080 from the host/browser as usual. */
        baseURL: 'http://frontend-proxy:8080',
        viewport: { width: 1280, height: 720 },
      },
    },
    browserChecks: {
      /* A glob pattern matches any Playwright .spec.ts files and automagically creates a Browser Check. This way, you
      * can just write Playwright code. See https://www.checklyhq.com/docs/constructs/including-checks/#browserchecks-testmatch
      * */
      testMatch: '**/__checks__/**/*.spec.ts',
    },
  },
  cli: {
    /* The default private location to use when running npx checkly test / trigger */
    privateRunLocation: 'local-demo-machine',
    /* An array of default reporters to use when a reporter is not specified with the "--reporter" flag */
    reporters: ['list'],
    /* How many times to retry a failing test run when running `npx checkly test` or `npx checkly trigger` (max. 3) */
    retries: 0,
  },
})

export default config
