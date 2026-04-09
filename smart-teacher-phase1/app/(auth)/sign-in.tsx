import { Link, router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, TextInput, View } from 'react-native';

import { Body, Card, PillButton, Screen, Subtitle, Title, palette } from '@/components/ui';
import { supabase } from '@/lib/supabase';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSignIn() {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.replace('/home');
    } catch (error) {
      Alert.alert('登录失败', error instanceof Error ? error.message : '请检查邮箱和密码');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Title>Smart Teacher</Title>
      <Body>第一阶段 MVP：登录注册、角色选择、虚拟老师配置、AI 文本问答、课程页、小测与成绩页。</Body>

      <Card>
        <Subtitle>登录</Subtitle>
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
        {loading ? <ActivityIndicator color={palette.accent} /> : <PillButton label="登录" onPress={onSignIn} />}
        <View style={styles.row}>
          <Body>还没有账号？</Body>
          <Link href="/sign-up" style={styles.link}>
            注册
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
