const path = require('path');
process.env.ANDROID_HOME = 'C:\\Users\\Gabo\\AppData\\Local\\Android\\Sdk';


exports.config = {
    // Runner Configuration
    runner: 'local',
    port: 4723, // default appium port

    // Specify Test Files
    specs: [
        './features/**/*.feature'
    ],
    exclude: [],

    // Capabilities
    maxInstances: 1,
    capabilities: [{
        maxInstances: 1,
        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(process.cwd(), 'app', 'MaterialLoginExample.apk'),
        'appium:appWaitActivity': '*',
        'appium:autoGrantPermissions': true,
        'appium:autoAcceptAlerts': true,
        'appium:noReset': false,
        'appium:fullReset': false,
    }],

    // Test Configurations
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 0,
    services: [
        ['appium', {
            command: 'appium',
        }]
    ],
    framework: 'cucumber',
    reporters: ['spec'],

    // Cucumber configuration
    cucumberOpts: {
        require: ['./features/step-definitions/steps.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        format: ['pretty'],
        colors: true,
        snippets: true,
        source: true,
        profile: [],
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    },

    // Hooks
    onComplete: function (exitCode, config, capabilities, results) {
        try {
            const { execSync } = require('child_process');
            const adbPath = path.join(process.env.ANDROID_HOME, 'platform-tools', 'adb');
            execSync(`"${adbPath}" uninstall com.sourcey.materialloginexample`);
            console.log('App successfully uninstalled after test suite completion.');
        } catch (error) {
            console.log('Could not uninstall app automatically. Ignore if already uninstalled.');
        }
    }
};
