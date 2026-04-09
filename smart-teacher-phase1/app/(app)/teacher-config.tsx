import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { Body, Card, PillButton, Screen, Subtitle, Title, palette } from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { teacherPersonas } from '@/lib/mock-data';
import { AgeGroup } from '@/types/data';

const ageGroups: AgeGroup[] = ['preschool', 'primary', 'middle', 'high', 'adult'];

export default function TeacherConfigScreen() {
  const [selectedTeacherId, setSelectedTeacherId] = useState(teacherPersonas[0].id);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('primary');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPreference();
  }, []);

  async function loadPreference() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const { data } = await supabase
      .from('student_preferences')
      .select('teacher_persona_id, age_group')
      .eq('user_id', user.id)
      .single();

    if (data?.teacher_persona_id) setSelectedTeacherId(data.teacher_persona_id);
    if (data?.age_group) setAgeGroup(data.age_group);
  }

  async function savePreference() {
    try {
      setSaving(true);
      const user = (await supabase.auth.getUser()).data.user;
      if (!user) return;

      const teacher = teacherPersonas.find((item) => item.id === selectedTeacherId)!;
      const { error } = await supabase.from('student_preferences').upsert({
        user_id: user.id,
        age_group: ageGroup,
        teacher_persona_id: teacher.id,
        subject: teacher.subject,
        style: teacher.style,
      });
      if (error) throw error;
      Alert.alert('保存成功', '你的虚拟老师配置已经更新。');
    } catch (error) {
      Alert.alert('保存失败', error instanceof Error ? error.message : '请稍后重试');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <Title>虚拟老师配置</Title>
      <Body>阶段一先支持选择老师形象、主要学科和年龄段。后续可以扩展数字人、语音和个性化课程。</Body>

      <Card>
        <Subtitle>选择年龄段</Subtitle>
        <View style={styles.wrap}>
          {ageGroups.map((item) => (
            <Tag key={item} active={ageGroup === item} label={item} onPress={() => setAgeGroup(item)} />
          ))}
        </View>
      </Card>

      <Card>
        <Subtitle>选择虚拟老师</Subtitle>
        <View style={styles.column}>
          {teacherPersonas.map((teacher) => {
            const active = teacher.id === selectedTeacherId;
            return (
              <Pressable
                key={teacher.id}
                onPress={() => setSelectedTeacherId(teacher.id)}
                style={[styles.teacherCard, active && styles.teacherCardActive]}
              >
                <Subtitle>
                  {teacher.avatarEmoji} {teacher.name}
                </Subtitle>
                <Body>
                  {teacher.subject} · {teacher.style}
                </Body>
                <Body>{teacher.description}</Body>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <PillButton label={saving ? '保存中...' : '保存配置'} onPress={savePreference} />
    </Screen>
  );
}

function Tag({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.tag, active && styles.tagActive]}>
      <Body>{label}</Body>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  column: {
    gap: 12,
  },
  tag: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#10182F',
  },
  tagActive: {
    borderColor: palette.accent,
    backgroundColor: '#182347',
  },
  teacherCard: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#10182F',
    gap: 4,
  },
  teacherCardActive: {
    borderColor: palette.accent,
  },
});
