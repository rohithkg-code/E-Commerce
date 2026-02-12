export default {
    default: {
        require: ['features/step_definitions/**/*.js', 'features/support/**/*.js'],
        format: ['progress', 'html:reports/cucumber-report.html'],
        formatOptions: {
            snippetInterface: 'async-await'
        },
        timeout: 15000, // Increase timeout from default 5000ms to 15000ms
        publishQuiet: true
    }
};
