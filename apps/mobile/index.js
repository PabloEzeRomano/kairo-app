import 'react-native-gesture-handler';
import { enableScreens } from 'react-native-screens';
enableScreens(true);

import { registerRootComponent } from 'expo';
import App from './App';

console.log('>>> index.js reached');
registerRootComponent(App);
