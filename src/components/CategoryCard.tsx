import { Image, Text, TouchableOpacity } from "react-native"
import { images } from "../../constants";

interface Props {
    item: any;
    onPress: () => void;
}

export const CategoryCard = ({ item, onPress }: Props) => {
    return (
        <TouchableOpacity onPress={onPress}
            className='flex-1 w-44 p-4 rounded-xl bg-white-100 border border-gray-50'
        >
            <Image
                source={item.image}
                className='w-full h-32'
                resizeMode='contain'
            />
            <Text className="text-base text-center font-quicksand-semibold text-dark-100 mt-2">{item.name}</Text>
        </TouchableOpacity>
    )
}