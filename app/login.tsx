import { Env } from "@/constants/environment";
import { useUser } from "@/hooks/use-user";
import { router } from "expo-router";
import React from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function LoginScreen() {
  const [loading, setLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { setUser } = useUser();

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      {loading && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size="large" color="blue" />
        </View>
      )}
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        LoginScreen
      </Text>
      <View>
        <Text>Email</Text>
        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
        />
        <Text>Password</Text>
        <TextInput
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <View>
        <TouchableOpacity
          style={{ backgroundColor: "blue", padding: 10, borderRadius: 5 }}
          onPress={async () => {
            setLoading(true);
            const response = await fetch(`${Env.apiUrl}/applogin`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                login_email: email,
                login_password: password,
              }),
            });
            if (response.status === 200) {
              const data = await response.json();
              if (data.token) {
                setUser(data);
                alert("Login successful");
                router.replace("/(tabs)");
              } else {
                alert("Login failed 1");
              }
            } else {
              alert("Login failed 2");
            }
            setLoading(false);
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
