/* eslint-env jest */

jest.mock('react-native-webview', () => {
  const { View } = require('react-native');
  return {
    default: View,
    WebView: View,
  };
});

jest.mock('@react-native-community/datetimepicker', () => {
  const { View } = require('react-native');
  return {
    default: View,
  };
});
