import { router } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "../../../constants";
import icons from "../../../constants/icons";
import { useCartStore } from "../../../store/cart.store";

// const initialItems = [
//   {
//     id: "1",
//     name: "Cheese Burger",
//     detail: "Classic · Regular",
//     price: 5.99,
//     image: images.burgerOne,
//     quantity: 1,
//   },
//   {
//     id: "2",
//     name: "Veggie Pizza",
//     detail: "Medium · Thin crust",
//     price: 8.99,
//     image: images.pizzaOne,
//     quantity: 1,
//   },
//   {
//     id: "3",
//     name: "Chicken Wrap",
//     detail: "Spicy · Extra sauce",
//     price: 6.99,
//     image: images.buritto,
//     quantity: 1,
//   },
// ];

export default function Cart() {
  // const [items, setItems] = useState(initialItems);
  // const subtotal = items.reduce(
  //   (total, item) => total + item.price * item.quantity,
  //   0,
  // );
  // const delivery = items.length ? 2.99 : 0;

  // const updateQuantity = (id: string, change: number) => {
  //   setItems((current) =>
  //     current
  //       .map((item) =>
  //         item.id === id ? { ...item, quantity: item.quantity + change } : item,
  //       )
  //       .filter((item) => item.quantity > 0),
  //   );
  // };

  const {
    items,
    getTotalItems,
    getTotalPrice,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useCartStore();
  const subtotal = getTotalPrice();
  const delivery = items.length ? 2.99 : 0;
  const totalItems = getTotalItems();

  return (
    <SafeAreaView className="flex-1 bg-amber-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="px-5 pb-32"
      >
        <View className="mb-7 mt-4 flex-row items-center justify-between">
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
            <Text className="mt-1 text-2xl font-quicksand-bold text-dark-100">
              Your cart
            </Text>
          </View>
          <View className="rounded-full bg-white px-4 py-2">
            <Text className="font-quicksand-bold text-primary">
              {totalItems} items
            </Text>
          </View>
        </View>

        {items.length ? (
          items.map((item) => {
            const customizations = item.customizations ?? [];
            const itemKey = `${item.id}-${customizations.map((customization) => customization.id).join("-")}`;

            return (
              <View
                key={itemKey}
                className="mb-4 flex-row items-center rounded-2xl bg-white p-3 shadow-sm"
              >
                <View className="size-24 items-center justify-center rounded-xl bg-orange-50">
                  <Image
                    source={item.image}
                    className="size-20"
                    resizeMode="contain"
                  />
                </View>
                <View className="ml-3 flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text
                      className="text-lg font-quicksand-bold text-dark-100"
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    <Pressable
                      onPress={() => removeItem(item.id, customizations)}
                    >
                      <Image
                        source={images.trash}
                        className="size-4"
                        tintColor="#878787"
                      />
                    </Pressable>
                  </View>
                  <Text className="mt-1 font-quicksand-medium text-gray-200">
                    {item.detail ?? "Standard"}
                  </Text>
                  <View className="mt-2 flex-row items-center justify-between">
                    <Text className="mt-2 text-lg font-quicksand-bold text-primary">
                      ${item.price.toFixed(2)}
                    </Text>
                    <View className="flex-row items-center rounded-full bg-orange-50 p-1">
                      <Pressable
                        onPress={() => decreaseQty(item.id, customizations)}
                        className="size-7 items-center justify-center rounded-full bg-white"
                      >
                        <Image
                          source={images.minus}
                          className="w-3 h-1"
                          tintColor="#181C2E"
                        />
                      </Pressable>
                      <Text className="w-7 text-center font-quicksand-bold text-dark-100">
                        {item.quantity}
                      </Text>
                      <Pressable
                        onPress={() => increaseQty(item.id, customizations)}
                        className="size-7 items-center justify-center rounded-full bg-primary"
                      >
                        <Image
                          source={images.plus}
                          className="size-3"
                          tintColor="#FFFFFF"
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
              </View>
            );
          })
        ) : (
          <View className="items-center rounded-2xl bg-white px-8 py-16">
            <Image
              source={images.emptyState}
              className="mb-5 size-36"
              resizeMode="contain"
            />
            <Text className="text-xl font-quicksand-bold text-dark-100">
              Your cart is empty
            </Text>
            <Text className="mt-2 text-center font-quicksand-medium text-gray-200">
              Add something delicious from the menu.
            </Text>
            <Pressable
              onPress={() => router.push("/search")}
              className="mt-5 h-14 w-full items-center justify-center rounded-full bg-primary"
            >
              <Text className="font-quicksand-bold text-white">
                Explore menu
              </Text>
            </Pressable>
          </View>
        )}

        <View className="mt-4 rounded-2xl bg-white p-5">
          <View className="mb-4 flex-row justify-between">
            <Text className="font-quicksand-medium text-gray-200">
              Subtotal
            </Text>
            <Text className="font-quicksand-semibold text-dark-100">
              ${subtotal.toFixed(2)}
            </Text>
          </View>
          <View className="mb-5 flex-row justify-between">
            <Text className="font-quicksand-medium text-gray-200">
              Delivery fee
            </Text>
            <Text className="font-quicksand-semibold text-dark-100">
              ${delivery.toFixed(2)}
            </Text>
          </View>
          <View className="mb-5 h-px bg-gray-100" />
          <View className="mb-5 flex-row justify-between">
            <Text className="text-lg font-quicksand-bold text-dark-100">
              Total
            </Text>
            <Text className="text-xl font-quicksand-bold text-primary">
              ${(subtotal + delivery).toFixed(2)}
            </Text>
          </View>
          <Pressable
            className={`h-14 items-center justify-center rounded-full ${items.length ? "bg-primary" : "bg-gray-200"}`}
            disabled={!items.length}
          >
            <Text className="font-quicksand-bold text-white">
              Proceed to checkout
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
