import { Link, router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, TextInput, View } from 'react-native';

import { Body, Card, PillButton, Screen, Subtitle, Title, palette } from '@/components/ui';
import { supabase } from '@/lib/supabase';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSignUp() {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: name },
        },
      });
      if (error) throw error;
      Alert.alert('注册成功', '请返回登录页登录，或检查邮箱确认链接。');
      router.replace('/sign-in');
    } catch (error) {
      Alert.alert('注册失败', error instanceof Error ? error.message : '请稍后重试');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Title>Create Account</Title>
      <Body>先完成账号创建，后续在首页进入角色和虚拟老师配置。</Body>

      <Card>
        <Subtitle>注册</Subtitle>
        <TextInput
          placeholder="Display name"
          placeholderTextColor={palette.subtext}
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          placeholder="Email"
          placeholderTextColor={palette.subtext}
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={palette.subtext}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
        {loading ? <ActivityIndicator color={palette.accent} /> : <PillButton label="注册" onPress={onSignUp} />}
        <View style={styles.row}>
          <Body>已有账号？</Body>
          <Link href="/sign-in" style={styles.link}>
            返回登录
          </Link>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: palette.text,
    backgroundColor: '#10182F',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  link: {
    color: palette.accentSoft,
    fontWeight: '700',
  },
});
