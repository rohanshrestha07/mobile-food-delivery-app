import { Image, Text, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";

interface Props {
    item: any;
    onPress: () => void;
}

export const ItemCard = ({ item, onPress }: Props) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="flex-1 w-full mt-4 rounded-xl bg-white-100 border border-gray-50 shadow-lg shadow-dark-100/70 overflow-hidden"
        >
            <View className="flex flex-col w-full h-44 py-4">
                <Image source={item.image} className="w-full h-full" resizeMode="contain" />
            </View>

            <View className="flex flex-col mt-2 p-4 bg-gray-100">
                <Text
                    className="text-lg font-quicksand-bold text-dark-100"
                    numberOfLines={1}
                >
                    {item.name}
                </Text>
                <View className="flex flex-row items-center gap-0.5">
                    <Image source={icons.star} className="size-3.5" />
                    <Text className="text-sm font-quicksand-bold text-dark-100 ml-0.5">
                        {item.rating} ({item.reviews})
                    </Text>
                </View>
                <View className="flex flex-row items-center justify-between mt-2">
                    <Text className="text-lg font-quicksand-bold text-dark-100">
                        ${item.price}
                    </Text>
                    <TouchableOpacity
                        className="flex flex-row items-center justify-center bg-primary rounded-full h-10 w-10"
                    >
                        <Image
                            source={icons.plus}
                            className="w-5 h-5"
                            tintColor="#FFFFFF"
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};
