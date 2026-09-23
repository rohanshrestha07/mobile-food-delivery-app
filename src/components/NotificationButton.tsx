import { View, Text, TouchableOpacity, Image } from 'react-native'
import icons from '../../constants/icons';

const NotificationButton = () => {
    const totalItems = 2;

    return (
        <TouchableOpacity
            className='cart-btn'
            onPress={() => { }}
        >
            <Image
                source={icons.bell}
                className="size-7"
                resizeMode="contain"
                tintColor="#000000"
            />
            {totalItems > 0 && (
                <View className='cart-badge'>
                    <Text className='small-bold text-white'>{totalItems}</Text>
                </View>
            )}
        </TouchableOpacity>
    )
}

export default NotificationButton