const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Add these lines for Firebase and other common issues
config.resolver.assetExts.push(
  'cjs', // For Firebase
  'db'   // For SQLite
);

module.exports = withNativeWind(config, { 
  input: "./global.css",
  // Add this for better NativeWind support
  projectRoot: __dirname
});