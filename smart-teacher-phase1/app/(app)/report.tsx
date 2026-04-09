import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Card, Screen, Subtitle, Title } from '@/components/ui';
import { supabase } from '@/lib/supabase';

type AttemptSummary = {
  averageScore: string;
  attempts: number;
};

export default function ReportScreen() {
  const [summary, setSummary] = useState<AttemptSummary>({ averageScore: '暂无', attempts: 0 });

  useEffect(() => {
    loadSummary();
  }, []);

  async function loadSummary() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const { data } = await supabase
      .from('quiz_attempts')
      .select('score, total_questions, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!data || data.length === 0) return;

    const avg = data.reduce((acc, item) => acc + item.score / item.total_questions, 0) / data.length;
    setSummary({
      attempts: data.length,
      averageScore: `${Math.round(avg * 100)} / 100`,
    });
  }

  return (
    <Screen>
      <Title>成绩与学习报告</Title>
      <Body>阶段一的报告聚焦在小测、学习状态和下一步建议，先把闭环跑通。</Body>

      <View style={styles.column}>
        <Card>
          <Subtitle>测验表现</Subtitle>
          <Body>累计测验次数：{summary.attempts}</Body>
          <Body>平均成绩：{summary.averageScore}</Body>
        </Card>

        <Card>
          <Subtitle>AI 学习建议</Subtitle>
          <Body>1. 先固定一个学科和一个虚拟老师，减少切换成本。</Body>
          <Body>2. 每节课后立即做 3-5 题小测，提高知识巩固率。</Body>
          <Body>3. 把错误题目发给 AI 老师，让它重新用更简单的方式解释。</Body>
        </Card>

        <Card>
          <Subtitle>下一阶段可扩展</Subtitle>
          <Body>实时语音问答、教师后台、学生画像、自适应课程推荐、游戏积分与排行榜。</Body>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  column: {
    gap: 12,
  },
});
