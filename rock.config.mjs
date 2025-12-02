import { platformIOS } from '@rock-js/platform-ios';
import { platformAndroid } from '@rock-js/platform-android';
import { pluginRepack } from '@rock-js/plugin-repack';
import { providerGitHub } from '@rock-js/provider-github';

export default {
  bundler: pluginRepack(),
  platforms: {
    ios: platformIOS(),
    android: platformAndroid(),
  },
  remoteCacheProvider: providerGitHub({
    owner: 'dannyhw',
    repository: 'rock-pnpm-repro',
  }),
};
