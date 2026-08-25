import { Redirect } from "expo-router";

export default function Index() {
  // App khulte hi user ko pehle Welcome/Login screen par bhejiye
  return <Redirect href="/welcome" />;
}