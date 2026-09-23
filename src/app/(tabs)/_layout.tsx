import { View, Text, Image } from 'react-native'
import { Tabs } from 'expo-router'
import icons from '../../../constants/icons';

interface TabIconProps {
    focused: boolean;
    icon: any;
    title: string;
}

const TabIcon = ({ focused, icon, title }: TabIconProps) => {
    return (
        <View className='flex-1 mt-3 flex flex-col items-center'>
            <Image
                source={icon}
                tintColor={focused ? '#FE8C00' : '#5D5F6D'}
                resizeMode='contain'
                className='size-7'
            />
            <Text className={`${focused ? 'text-primary': 'text-gray-200 '} text-sm font-bold w-full text-center mt-1`} >{title}</Text>
        </View>
    )
}

const TabLayout = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: 'absolute',
                    minHeight: 80,
                    bottom: 30,
                    borderRadius: 50,
                    marginHorizontal: 20,
                    backgroundColor: 'white',
                    shadowColor: '#1a1a1a',
                    shadowOffset: {
                        width: 0,
                        height: 2,
                    },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 5,
                }
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            title='Home'
                            icon={icons.home}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='search'
                options={{
                    title: 'Search',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            title='Explore'
                            icon={icons.search}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='cart'
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            title='Cart'
                            icon={icons.bag}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='profile'
                options={{
                    title: 'Profile',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            focused={focused}
                            title='Profile'
                            icon={icons.profile}
                        />
                    )
                }}
            />
        </Tabs>
    )
}

export default TabLayout