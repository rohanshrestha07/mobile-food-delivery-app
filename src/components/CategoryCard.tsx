import { Image, Text, TouchableOpacity, View } from "react-native"
import { images } from "../../constants";

interface Props {
    item: any;
    onPress: () => void;
    selectedCategory: string;
}

export const CategoryCard = ({ item, selectedCategory, onPress }: Props) => {
    return (
        <View>
            <TouchableOpacity onPress={onPress}
                className={`flex-1 h-28 w-28 p-4 rounded-full border border-amber-200 ${selectedCategory === item.name ? 'bg-primary' : 'bg-white' }`}
            >
                <Image
                    source={item.image}
                    className='w-full h-20'
                    resizeMode='contain'
                />
            </TouchableOpacity>
            <Text 
                className={`mt-2 text-base text-center ${selectedCategory === item.name ? 'text-primary font-quicksand-bold' : 'text-dark-100 font-quicksand-semibold'}`}
            >
                {item.name}
            </Text>
        </View>
    )
}