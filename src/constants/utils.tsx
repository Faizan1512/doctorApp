import { ParamListBase, RouteProp } from '@react-navigation/native';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import strings from './strings';
import { logo } from '../assets/images';
const titleOptions = (route: any) => {
    switch (route.name) {
        case 'TabHome':
            return strings.app_name;
        case 'TabOrderHistory':
            return strings.app_name;
        case 'TabAlfaMallScreen':
            return strings.app_name;
        case 'TabProfile':
            return strings.app_name;

        default:
            break;
    }
};
const iconOptions = (route: any) => {
    switch (route.name) {
        case 'TabHome':
            return logo;
        case 'TabOrderHistory':
            return logo;
        case 'TabAlfaMallScreen':
            return logo;
        case 'TabProfile':
            return logo;
        default:
            break;
    }
};

export const screenOptions = ({
    route,
}: {
    route: RouteProp<ParamListBase, string>;
}): BottomTabNavigationOptions => ({
    headerShown: false,
    title: titleOptions(route),
    tabBarIcon: iconOptions(route),
});