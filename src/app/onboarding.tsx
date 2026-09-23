import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    NativeScrollEvent,
    NativeSyntheticEvent,
    Pressable,
    StatusBar,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ONBOARDING_COMPLETE_KEY = "food_delivery.onboarding.complete";
const { width } = Dimensions.get("window");

const pages = [
    {
        id: "choose-meal",
        eyebrow: "CHOOSE YOUR MEAL",
        title: "Choose your meal!",
        description:
        "Discover delicious meals from your favorite restaurants in just a few taps.",
        image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzGtGlAnpxddrjXQcOzlbdpan4L4yZBmFVl-HYglE6-A&s=10",
    },
    {
        id: "special-offer",
        eyebrow: "SPECIAL OFFER",
        title: "Get a special offer!",
        description:
        "Sign up today and enjoy exclusive discounts with a tasty deal on your first meal.",
        image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTymrFbAXioXZD877NoFxhyFJ0Lsj8I4kAPzTvgkJCWJQ&s=10",
    },
    {
        id: "track-order",
        eyebrow: "TRACK YOUR ORDER",
        title: "Track your order now!",
        description:
        "Follow your meal in real time, from the kitchen straight to your door.",
        image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStUEenUT38zs2u02_y-EJKrnKEJE71JOWZB8I9A1iMXA&s=10",
    },
];

export default function Onboarding() {
    const router = useRouter();
    const listRef = useRef<FlatList>(null);
    const [page, setPage] = useState(0);

    const finishOnboarding = async () => {
        await AsyncStorage.setItem(ONBOARDING_COMPLETE_KEY, "true");
        router.replace("/(tabs)");
    };

    const goNext = () => {
        if (page === pages.length - 1) {
            finishOnboarding();
            return;
        }

        listRef.current?.scrollToIndex({ index: page + 1, animated: true });
    };

    const updatePage = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        setPage(Math.round(event.nativeEvent.contentOffset.x / width));
    };

    return (
        <SafeAreaView className="flex-1 bg-[#FCF8F1]">
            <StatusBar barStyle="dark-content" />
            <View className="flex-row items-center justify-between px-6 pt-2">
                <Text className="text-2xl font-quicksand-bold text-primary">Foodie</Text>
                <Pressable onPress={finishOnboarding} hitSlop={12}>
                    <Text className="font-quicksand-semibold text-sm text-[#80796F]">
                        Skip
                    </Text>
                </Pressable>
            </View>

            <FlatList
                ref={listRef}
                data={pages}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={updatePage}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={{ width }} className="px-6 pt-7">
                        <View className="h-[52%] overflow-hidden rounded-[34px] bg-[#F2E6D7]">
                            <Image
                                source={{ uri: item.image }}
                                className="h-full w-full"
                                resizeMode="cover"
                            />
                        </View>

                        <View className="pt-8">
                            <Text className="mb-3 font-quicksand-bold text-xs tracking-[2px] text-primary">
                                {item.eyebrow}
                            </Text>
                            <Text className="max-w-[340px] font-quicksand-bold text-[36px] leading-[42px] text-[#25231F]">
                                {item.title}
                            </Text>
                            <Text className="mt-4 max-w-[330px] font-quicksand-medium text-base leading-6 text-[#80796F]">
                                {item.description}
                            </Text>
                        </View>
                    </View>
                )}
            />

            <View className="flex-row items-center justify-between px-6 pb-4 pt-2">
                <View className="flex-row items-center gap-2">
                    {pages.map((item, index) => (
                        <View
                            key={item.id}
                            className={`h-2 rounded-full ${index === page ? "w-8 bg-primary" : "w-2 bg-[#D8CEC0]"}`}
                        />
                    ))}
                </View>
                <Pressable
                    onPress={goNext}
                    className="flex-row items-center justify-center rounded-full bg-primary px-7 py-4 active:opacity-80"
                >
                    <Text className="font-quicksand-bold text-base text-white">
                        {page === pages.length - 1 ? "Get started" : "Next"}
                    </Text>
                    <Text className="ml-3 text-xl text-white">→</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
