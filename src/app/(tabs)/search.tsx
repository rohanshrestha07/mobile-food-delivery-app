import { ItemCard } from "@/components/ItemCard";
import { useState } from "react";
import { FlatList, Image, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images, POPULAR_ITEMS } from "../../../constants";
import icons from "../../../constants/icons";
import { router } from "expo-router";

const categories = ["All", "Burger", "Pizza", "Wrap", "Burrito", "Sides"];

export default function Search() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");

    const filteredItems = POPULAR_ITEMS.filter((item) => {
        const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
        const matchesCategory =
        category === "All" ||
        item.name.toLowerCase().includes(category.toLowerCase());
        return matchesQuery && matchesCategory;
    });

    return (
        <SafeAreaView className="flex-1 bg-amber-50">
            <FlatList
                data={filteredItems}
                numColumns={2}
                keyExtractor={(item) => item.id}
                columnWrapperStyle={{ gap: 12 }}
                contentContainerClassName="px-5 pb-32"
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View className="flex-1">
                        <ItemCard item={item} onPress={() => {}} />
                    </View>
                )}
                ListHeaderComponent={
                    <View>
                        <View className="mb-5 mt-4 flex-row items-center justify-between">
                            <View className="flex-row items-center gap-4">
                                <TouchableOpacity
                                    onPress={() => router.back()}
                                >
                                    <Image
                                        source={icons.arrowback}
                                        className="size-6"
                                        tintColor="#000000"
                                        resizeMode="contain"
                                    />
                                </TouchableOpacity>
                                <Text className="mt-1 text-2xl font-quicksand-bold text-dark-100">
                                    Explore Menu
                                </Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => router.push('/cart')}
                            >
                                <Image
                                    source={icons.bag}
                                    className="size-7"
                                    tintColor="#000000"
                                    resizeMode="contain"
                                />
                            </TouchableOpacity>
                        </View>

                        <View className="searchbar h-14 px-4">
                            <Image
                                source={icons.search}
                                className="size-5"
                                tintColor="#FE8C00"
                            />
                            <TextInput
                                value={query}
                                onChangeText={setQuery}
                                placeholder="Search pizza, burger, pasta..."
                                placeholderTextColor="#878787"
                                className="flex-1 font-quicksand-medium text-base text-dark-100"
                            />
                            <Pressable className="size-9 items-center justify-center rounded-full bg-orange-50">
                                <Image
                                source={icons.filter}
                                className="size-4"
                                tintColor="#FE8C00"
                                />
                            </Pressable>
                        </View>

                        {/* <View className="mt-6 flex-row items-center justify-between">
                            <Text className="text-xl font-quicksand-bold text-dark-100">
                                Categories
                            </Text>
                            <Text className="font-quicksand-semibold text-primary">
                                {filteredItems.length} dishes
                            </Text>
                        </View> */}
                        <FlatList
                            data={categories}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item) => item}
                            contentContainerClassName="gap-2 py-4"
                            renderItem={({ item }) => (
                                <Pressable
                                    onPress={() => setCategory(item)}
                                    className={`rounded-full px-5 py-3 ${category === item ? "bg-primary" : "bg-white"}`}
                                >
                                    <Text
                                        className={`font-quicksand-semibold ${category === item ? "text-white" : "text-dark-100"}`}
                                    >
                                        {item}
                                    </Text>
                                </Pressable>
                            )}
                        />
                        {/* <View className="mb-1 mt-2 flex-row items-center justify-between">
                            <Text className="text-xl font-quicksand-bold text-dark-100">
                                Popular today
                            </Text>
                            <Image source={icons.star} className="size-5" />
                        </View> */}
                    </View>
                }
                ListEmptyComponent={
                    <View className="items-center py-16">
                        <Text className="font-quicksand-semibold text-gray-200">
                            No dishes found
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}
