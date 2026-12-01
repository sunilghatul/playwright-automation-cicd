// Allure 3 configuration.
// singleFile: true builds the whole report as ONE index.html file,
// so it can be attached to an email and opened offline with a double-click.
export default {
  name: "Playwright Automation Report",
  plugins: {
    awesome: {
      options: {
        singleFile: true,
      },
    },
  },
};
