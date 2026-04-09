import { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { Body, Card, PillButton, Screen, Subtitle, Title, palette } from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { sampleQuiz } from '@/lib/mock-data';

export default function QuizScreen() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    return sampleQuiz.reduce((acc, question) => {
      return acc + (answers[question.id] === question.correctIndex ? 1 : 0);
    }, 0);
  }, [answers]);

  async function submitQuiz() {
    setSubmitted(true);
    const user = (await supabase.auth.getUser()).data.user;
    if (user) {
      await supabase.from('quiz_attempts').insert({
        user_id: user.id,
        quiz_key: 'phase1-demo',
        score,
        total_questions: sampleQuiz.length,
      });
    }
    Alert.alert('提交成功', `你本次得分 ${score}/${sampleQuiz.length}`);
  }

  return (
    <Screen>
      <Title>互动小测</Title>
      <Body>阶段一先做单项选择题和基础记录，方便后续接入评分系统。</Body>

      {sampleQuiz.map((question, index) => (
        <Card key={question.id}>
          <Subtitle>
            Q{index + 1}. {question.prompt}
          </Subtitle>
          <View style={styles.column}>
            {question.choices.map((choice, choiceIndex) => {
              const active = answers[question.id] === choiceIndex;
              const showCorrect = submitted && question.correctIndex === choiceIndex;
              const showWrong = submitted && active && question.correctIndex !== choiceIndex;
              return (
                <Pressable
                  key={choice}
                  onPress={() => setAnswers((prev) => ({ ...prev, [question.id]: choiceIndex }))}
                  style={[
                    styles.option,
                    active && styles.optionActive,
                    showCorrect && styles.optionCorrect,
                    showWrong && styles.optionWrong,
                  ]}
                >
                  <Body>{choice}</Body>
                </Pressable>
              );
            })}
          </View>
          {submitted && <Body>解析：{question.explanation}</Body>}
        </Card>
      ))}

      <PillButton label={submitted ? `已提交：${score}/${sampleQuiz.length}` : '提交小测'} onPress={submitQuiz} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  column: {
    gap: 10,
  },
  option: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#10182F',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  optionActive: {
    borderColor: palette.accent,
  },
  optionCorrect: {
    borderColor: palette.success,
  },
  optionWrong: {
    borderColor: palette.danger,
  },
});
