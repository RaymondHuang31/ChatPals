import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { Body, Card, PillButton, Screen, Subtitle, Title, palette } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { progressCards } from '@/lib/mock-data';
import { UserRole } from '@/types/data';

export default function HomeScreen() {
  const { profile, refreshProfile, signOut } = useAuth();

  async function setRole(role: UserRole) {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      role,
      display_name: profile?.displayName || user.user_metadata?.display_name || '',
    });

    if (error) {
      Alert.alert('保存失败', error.message);
      return;
    }

    await refreshProfile();
  }

  return (
    <Screen>
      <Title>欢迎回来 {profile?.displayName || 'Learner'}</Title>
      <Body>这是第一阶段首页，集中放置角色选择、主要功能入口和学习概览。</Body>

      <Card>
        <Subtitle>身份选择</Subtitle>
        <Body>当前身份：{profile?.role ?? '未设置'}</Body>
        <View style={styles.row}>
          <PillButton label="我是学生" onPress={() => setRole('student')} />
          <PillButton label="我是老师" onPress={() => setRole('teacher')} variant="secondary" />
        </View>
      </Card>

      <Card>
        <Subtitle>主要功能</Subtitle>
        <View style={styles.grid}>
          <NavCard title="虚拟老师配置" desc="选择形象、学科和风格" onPress={() => router.push('/teacher-config')} />
          <NavCard title="AI 问答" desc="文本交互版智能老师" onPress={() => router.push('/ai-chat')} />
          <NavCard title="线上课程" desc="课程卡片和章节内容" onPress={() => router.push('/course')} />
          <NavCard title="互动小测" desc="阶段一先做轻量答题" onPress={() => router.push('/quiz')} />
          <NavCard title="成绩报告" desc="学习时长、测验和建议" onPress={() => router.push('/report')} />
        </View>
      </Card>

      <Card>
        <Subtitle>学习概览</Subtitle>
        <View style={styles.grid}>
          {progressCards.map((item) => (
            <View key={item.label} style={styles.metric}>
              <Body>{item.label}</Body>
              <Subtitle>{item.value}</Subtitle>
            </View>
          ))}
        </View>
      </Card>

      <PillButton label="退出登录" onPress={signOut} variant="secondary" />
    </Screen>
  );
}

function NavCard({ title, desc, onPress }: { title: string; desc: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.navCard, pressed && { opacity: 0.85 }] }>
      <Subtitle>{title}</Subtitle>
      <Body>{desc}</Body>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  navCard: {
    width: '48%',
    minHeight: 108,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#10182F',
    padding: 14,
    gap: 6,
  },
  metric: {
    width: '48%',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#10182F',
    padding: 14,
    gap: 6,
  },
});
