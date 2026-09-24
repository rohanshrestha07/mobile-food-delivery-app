import CartButton from "@/components/CartButton";
import CategoryFilter from "@/components/CategoryFilter";
import { ItemCard } from "@/components/ItemCard";
import NotificationButton from "@/components/NotificationButton";
import Search from "@/components/Search";
import { router } from "expo-router";
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Fragment } from "react/jsx-runtime";
import { images, offers, POPULAR_ITEMS } from "../../../constants";

export default function Index() {
  const { width } = useWindowDimensions();

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <FlatList
        data={POPULAR_ITEMS}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <View className="flex-1">
            <ItemCard item={item} />
          </View>
        )}
        contentContainerClassName="pb-32 px-5"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View>
            <View className="flex flex-row justify-between w-full my-4">
              <View className="flex-start">
                <Text className="text-sm font-semibold text-primary">
                  DELIVER TO
                </Text>
                <TouchableOpacity className="flex flex-row items-center gap-x-1 mt-0.5">
                  <Image source={images.location} className="size-5 mr-1" />
                  <Text className="font-quicksand-bold text-dark-100">
                    Home
                  </Text>
                  <Image
                    source={images.arrowDown}
                    className="size-3"
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
              <View className="flex flex-row items-center gap-4">
                <NotificationButton />
                <CartButton />
              </View>
            </View>

            <Search />

            <View className="my-3">
              <FlatList
                data={offers}
                renderItem={({ item, index }) => {
                  const isEven = index % 2 === 0;

                  return (
                    <View style={{ width: width - 40 }}>
                      <Pressable
                        className={`offer-card ${isEven ? "flex-row-reverse" : "flex-row"}`}
                        style={{ backgroundColor: item.color }}
                        android_ripple={{ color: "#fffff22" }}
                      >
                        {({ pressed }) => (
                          <Fragment>
                            <View className={`h-full w-1/2`}>
                              <Image
                                source={item.image}
                                className="size-full"
                                resizeMode="contain"
                              />
                            </View>
                            <View
                              className={`offer-card__info ${isEven ? "pl-10" : "pr-10"}`}
                            >
                              <Text className="h1-bold text-white leading-tight">
                                {item.title}
                              </Text>
                              <Image
                                source={images.arrowRight}
                                className="size-10"
                                resizeMode="contain"
                                tintColor="#FFFFFF"
                              />
                            </View>
                          </Fragment>
                        )}
                      </Pressable>
                    </View>
                  );
                }}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="flex gap-5 mt-5"
              />
            </View>

            <View className="my-5">
              <View className="flex flex-row items-center justify-between">
                <Text className="text-xl font-quicksand-bold text-dark-100">
                  Categories
                </Text>
                <TouchableOpacity
                  onPress={() => router.push("/categories" as never)}
                >
                  <Text className="text-base font-quicksand-bold text-primary">
                    See all
                  </Text>
                </TouchableOpacity>
              </View>
              <CategoryFilter />
            </View>

            <View className="flex flex-row items-center justify-between">
              <Text className="text-xl font-quicksand-bold text-dark-100">
                Popular Items
              </Text>
              <TouchableOpacity>
                <Text className="text-base font-quicksand-bold text-primary">
                  See all
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
