// app/_layout.tsx

import "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";

export default function RootLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#2563eb",
        },
        headerTintColor: "#ffffff",
        drawerActiveTintColor: "#2563eb",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Home",
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="reports/index"
        options={{
          title: "Daftar Laporan",
          drawerLabel: "Daftar Laporan",
        }}
      />

      <Drawer.Screen
        name="reports/create"
        options={{
          title: "Tambah Laporan",
          drawerLabel: "Tambah Laporan",
        }}
      />

      <Drawer.Screen
        name="reports/[id]"
        options={{
          title: "Detail Laporan",
          drawerItemStyle: { display: "none" },
        }}
      />
    </Drawer>
  );
}