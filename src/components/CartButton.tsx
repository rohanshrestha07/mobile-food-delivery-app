import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import icons from '../../constants/icons';
import { router } from 'expo-router';

const CartButton = () => {
    const totalItems = 10;

    return (
        <TouchableOpacity
            className='cart-btn'
            onPress={() => router.push('/cart')}
        >
            <Image
                source={icons.bag}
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

export default CartButton