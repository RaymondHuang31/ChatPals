import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Body, Card, PillButton, Screen, Subtitle, Title } from '@/components/ui';
import { sampleLessons } from '@/lib/mock-data';

export default function CourseScreen() {
  return (
    <Screen>
      <Title>线上课程</Title>
      <Body>阶段一先完成课程列表、课程摘要和单节学习目标。后续可继续接视频、互动课件和教师后台发布。</Body>

      <View style={styles.column}>
        {sampleLessons.map((lesson) => (
          <Card key={lesson.id}>
            <Subtitle>{lesson.title}</Subtitle>
            <Body>
              {lesson.subject} · {lesson.duration}
            </Body>
            <Body>{lesson.summary}</Body>
            <Body>学习目标：{lesson.objective}</Body>
          </Card>
        ))}
      </View>

      <PillButton label="去做小测" onPress={() => router.push('/quiz')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  column: {
    gap: 12,
  },
});
