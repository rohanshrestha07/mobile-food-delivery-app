import { router } from "expo-router";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "../../../constants";
import icons from "../../../constants/icons";

const categories = [
    { id: "pizza", name: "Pizza", count: 12, image: images.pizzaOne },
    { id: "pasta", name: "Pasta", count: 18, image: images.buritto },
    { id: "risotto", name: "Risotto", count: 8, image: images.mushrooms },
    { id: "salad", name: "Salad", count: 10, image: images.salad },
    { id: "desserts", name: "Desserts", count: 6, image: images.cheese },
    { id: "drinks", name: "Drinks", count: 7, image: images.burgerTwo },
];

export default function Categories() {
    return (
        <SafeAreaView className="flex-1 bg-amber-50">
            <FlatList
                data={categories}
                numColumns={2}
                keyExtractor={(item) => item.id}
                columnWrapperStyle={{ gap: 14 }}
                contentContainerClassName="px-5 pb-8"
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() =>
                        router.push({
                            pathname: "/(tabs)/search",
                            params: { category: item.name },
                        })
                        }
                        className="mb-4 flex-1 overflow-hidden rounded-2xl bg-white shadow-sm"
                    >
                        <Image
                            source={item.image}
                            className="h-32 w-full"
                            resizeMode="contain"
                        />
                        <View className="px-3 pb-4 pt-3">
                            <Text className="text-base font-quicksand-bold text-dark-100">
                                {item.name}
                            </Text>
                            <Text className="mt-1 font-quicksand-medium text-gray-200">
                                {item.count} items
                            </Text>
                        </View>
                    </Pressable>
                )}
                ListHeaderComponent={
                    <View>
                        <View className="mb-6 mt-3 flex-row items-center justify-between">
                            <View className="flex-row items-center gap-4">
                                <Pressable
                                    onPress={() => router.back()}
                                    className="size-10 items-center justify-center rounded-full bg-white"
                                >
                                    <Image
                                        source={icons.arrowback}
                                        className="size-5"
                                        tintColor="#181C2E"
                                    />
                                </Pressable>
                                <Text className="text-2xl font-quicksand-bold text-dark-100">
                                    Categories
                                </Text>
                            </View>
                            <Pressable className="size-10 items-center justify-center rounded-full bg-white">
                                <Image
                                source={icons.search}
                                className="size-5"
                                tintColor="#181C2E"
                                />
                            </Pressable>
                        </View>
                        <Text className="mb-4 font-quicksand-medium text-gray-200">
                            Find your next favorite dish
                        </Text>
                    </View>
                }
                ListFooterComponent={
                    <View className="items-center px-4 pb-4 pt-6">
                        <View className="mb-3 h-px w-20 bg-primary" />
                        <Text className="text-center text-lg font-quicksand-bold italic text-primary">
                            Explore more categories
                        </Text>
                        <Text className="mt-1 text-center font-quicksand-medium text-dark-100">
                            Discover a variety of dishes and flavors to satisfy your cravings.
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}
