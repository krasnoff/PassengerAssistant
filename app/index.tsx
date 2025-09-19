// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/chat" />; // change to your first real route
}
