import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    Image,
    ImageBackground,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images, POPULAR_ITEMS } from "../../../constants";
import icons from "../../../constants/icons";
import { useCartStore } from "../../../store/cart.store";
import type { CartCustomization } from "../../../type";

const sizes = [
  { id: "small", name: "Small", subtitle: '8"', price: 0 },
  { id: "medium", name: "Medium", subtitle: '10"', price: 2 },
  { id: "large", name: "Large", subtitle: '12"', price: 4 },
];

const featureItems = [
  { label: "Vegetarian", icon: images.check },
  { label: "Fresh ingredients", icon: images.check },
  { label: "Handmade", icon: images.person },
];

export default function MenuItemDetails() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const addItem = useCartStore((state) => state.addItem);
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedSizeId, setSelectedSizeId] = useState("small");

    const item =
        POPULAR_ITEMS.find((menuItem) => menuItem.id === id) ?? POPULAR_ITEMS[0];
    const selectedSize =
        sizes.find((size) => size.id === selectedSizeId) ?? sizes[0];
    const itemPrice = item.price + selectedSize.price;
    const totalPrice = itemPrice * quantity;
    const customization: CartCustomization = {
        id: selectedSize.id,
        name: selectedSize.name,
        price: selectedSize.price,
        type: "size",
    };

    const addToCart = () => {
        for (let index = 0; index < quantity; index += 1) {
        addItem({
            ...item,
            customizations: [customization],
            detail: `${selectedSize.name} · ${selectedSize.subtitle}`,
        });
        }
        router.push("/cart");
    };

    return (
        <View className="flex-1 bg-amber-50">
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="pb-8"
            >
                <ImageBackground
                    source={item.image}
                    resizeMode="contain"
                    className="h-[350px] items-center justify-center bg-[#34251b]"
                >
                    <View className="absolute inset-0 bg-black/10" />
                </ImageBackground>

                <View className="-mt-8 rounded-t-[32px] bg-amber-50 px-5 pb-5 pt-6">
                    <View className="flex-row items-start justify-between">
                        <View className="flex-1 pr-4">
                            <Text className="text-2xl font-quicksand-bold text-dark-100">
                                {item.name}
                            </Text>
                            <View className="mt-2 flex-row items-center">
                                <Image source={icons.star} className="mr-1 size-4" />
                                <Text className="font-quicksand-bold text-dark-100">
                                    {item.rating}
                                </Text>
                                <Text className="ml-1 font-quicksand-medium text-gray-200">
                                    ({item.reviews} reviews)
                                </Text>
                            </View>
                        </View>
                        <Text className="pt-1 text-xl font-quicksand-bold text-dark-100">
                            ${itemPrice.toFixed(2)}
                        </Text>
                    </View>

                    <Text className="mt-4 leading-5 font-quicksand-medium text-gray-200">
                        A delicious {item.name.toLowerCase()} made with fresh ingredients,
                        rich flavors, and our signature house recipe. Simple, generous, and
                        made to order.
                    </Text>

                    <View className="mt-6 flex-row justify-between rounded-2xl bg-white px-3 py-4">
                        {featureItems.map((feature) => (
                            <View key={feature.label} className="flex-1 items-center">
                                <View className="size-9 items-center justify-center rounded-full bg-amber-50">
                                    <Image
                                        source={feature.icon}
                                        className="size-5"
                                        tintColor="#FE8C00"
                                    />
                                </View>
                                <Text className="mt-2 text-center text-[10px] font-quicksand-semibold text-dark-100">
                                    {feature.label}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <Text className="mt-7 text-lg font-quicksand-bold text-dark-100">
                        Size
                    </Text>
                    <View className="mt-3 flex-row gap-3">
                        {sizes.map((size) => {
                            const selected = selectedSizeId === size.id;
                            return (
                                <Pressable
                                    key={size.id}
                                    onPress={() => setSelectedSizeId(size.id)}
                                    className={`flex-1 items-center rounded-xl border py-3 ${selected ? "border-primary bg-primary" : "border-gray-100 bg-white"}`}
                                >
                                    <Text
                                        className={`font-quicksand-bold ${selected ? "text-white" : "text-dark-100"}`}
                                    >
                                        {size.name}
                                    </Text>
                                    <Text
                                        className={`mt-1 text-xs font-quicksand-medium ${selected ? "text-green-100" : "text-gray-200"}`}
                                    >
                                        {size.subtitle}
                                    </Text>
                                </Pressable>
                            );
                        })}
                    </View>

                    {/* <View className="mt-7 flex-row items-center gap-3">
                        <View className="flex-row items-center rounded-full border border-gray-100 bg-white p-1">
                        <Pressable
                            onPress={() =>
                            setQuantity((current) => Math.max(1, current - 1))
                            }
                            className="size-9 items-center justify-center rounded-full bg-amber-50"
                        >
                            <Image
                            source={images.minus}
                            className="h-1 w-3"
                            tintColor="#181C2E"
                            />
                        </Pressable>
                        <Text className="w-9 text-center font-quicksand-bold text-dark-100">
                            {quantity}
                        </Text>
                        <Pressable
                            onPress={() => setQuantity((current) => current + 1)}
                            className="size-9 items-center justify-center rounded-full bg-amber-50"
                        >
                            <Image
                            source={images.plus}
                            className="size-3"
                            tintColor="#181C2E"
                            />
                        </Pressable>
                        </View>
                        <Pressable
                            onPress={addToCart}
                            className="h-[52px] flex-1 flex-row items-center justify-center rounded-full bg-[#315C3A]"
                        >
                            <Text className="font-quicksand-bold text-white">
                                Add to Cart
                            </Text>
                            <Text className="ml-3 font-quicksand-bold text-green-100">
                                ${totalPrice.toFixed(2)}
                            </Text>
                        </Pressable>
                    </View> */}
                </View>
            </ScrollView>

            <SafeAreaView className="absolute inset-x-0 top-0 z-10" edges={["top"]}>
                <View className="flex-row items-center justify-between px-4 pt-2">
                    <Pressable
                        onPress={() => router.back()}
                        className="size-10 items-center justify-center rounded-full bg-white shadow-sm"
                    >
                        <Image
                        source={icons.arrowback}
                        className="size-5"
                        tintColor="#181C2E"
                        />
                    </Pressable>
                    <Pressable
                        onPress={() => setIsFavorite((current) => !current)}
                        className="size-10 items-center justify-center rounded-full bg-white shadow-sm"
                    >
                        <Image
                        source={icons.heart}
                        className="size-5"
                        tintColor={isFavorite ? "#D33B0D" : "#181C2E"}
                        />
                    </Pressable>
                </View>
            </SafeAreaView>

            <View className="absolute bottom-8 left-4 right-4 flex-row items-center gap-3">
                <View className="flex-row items-center rounded-full border border-gray-100 bg-white p-1">
                    <Pressable
                        onPress={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                        }
                        className="size-9 items-center justify-center rounded-full bg-amber-50"
                    >
                        <Image
                        source={images.minus}
                        className="h-1 w-3"
                        tintColor="#181C2E"
                        />
                    </Pressable>
                    <Text className="w-9 text-center font-quicksand-bold text-dark-100">
                        {quantity}
                    </Text>
                    <Pressable
                        onPress={() => setQuantity((current) => current + 1)}
                        className="size-9 items-center justify-center rounded-full bg-amber-50"
                    >
                        <Image
                        source={images.plus}
                        className="size-3"
                        tintColor="#181C2E"
                        />
                    </Pressable>
                </View>
                <Pressable
                    onPress={addToCart}
                    className="h-[52px] flex-1 flex-row items-center justify-center rounded-full bg-primary"
                >
                    <Text className="font-quicksand-bold text-white">
                        Add to Cart
                    </Text>
                    <Text className="ml-3 font-quicksand-bold text-green-100">
                        ${totalPrice.toFixed(2)}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}
