import {view, Text} from 'react-native';
import { View } from 'react-native-web';
import {COLORS} from "../constants/colors.js"
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SafeScreen = ({children}) =>{
    const insets =useSafeAreaInsets(); 
    return (
        <View style={{paddingTop:insets.top, flex:1, backgroundColor:COLORS.background}}>
            {children}
        </View>
    )
}

export default SafeScreen; 