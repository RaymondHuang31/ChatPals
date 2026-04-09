import { useEffect, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Body, Card, Screen, Subtitle, Title, palette } from '@/components/ui';
import { askTeacher } from '@/lib/chat';
import { supabase } from '@/lib/supabase';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

export default function AiChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      role: 'assistant',
      text: '你好，我是你的智能老师。你可以让我解释知识点、出例题，或者把内容讲得更简单。',
    },
  ]);
  const [input, setInput] = useState('请用简单中文解释什么是分数');
  const [sending, setSending] = useState(false);
  const prefRef = useRef<Record<string, unknown>>({});

  useEffect(() => {
    loadPreference();
  }, []);

  async function loadPreference() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;
    const { data } = await supabase
      .from('student_preferences')
      .select('age_group, subject, style, teacher_persona_id')
      .eq('user_id', user.id)
      .single();
    prefRef.current = data ?? {};
  }

  async function send() {
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    const userMessage: Message = {
      id: String(Date.now()),
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setSending(true);

    try {
      const reply = await askTeacher(trimmed, prefRef.current);
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: 'assistant',
          text: reply,
        },
      ]);
    } catch (error) {
      Alert.alert('AI 回复失败', error instanceof Error ? error.message : '请确认 Supabase Edge Function 已配置');
    } finally {
      setSending(false);
    }
  }

  return (
    <Screen>
      <Title>AI 实时问答（文本版）</Title>
      <Body>阶段一先做文本问答。下一阶段再切换到 Realtime 语音版本。</Body>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Card>
          <Subtitle>对话区</Subtitle>
          <View style={styles.chatBox}>
            {messages.map((message) => (
              <View key={message.id} style={[styles.bubble, message.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
                <Text style={styles.bubbleLabel}>{message.role === 'user' ? 'You' : 'Teacher'}</Text>
                <Text style={styles.bubbleText}>{message.text}</Text>
              </View>
            ))}
          </View>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="输入你想问的问题..."
            placeholderTextColor={palette.subtext}
            style={styles.input}
            multiline
          />
          <Pressable onPress={send} style={[styles.sendButton, sending && { opacity: 0.6 }]}>
            <Text style={styles.sendLabel}>{sending ? '发送中...' : '发送'}</Text>
          </Pressable>
        </Card>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chatBox: {
    gap: 10,
  },
  bubble: {
    borderRadius: 16,
    padding: 12,
    gap: 4,
  },
  userBubble: {
    backgroundColor: '#24345F',
    alignSelf: 'flex-end',
  },
  assistantBubble: {
    backgroundColor: '#10182F',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: palette.border,
  },
  bubbleLabel: {
    color: palette.accentSoft,
    fontWeight: '700',
  },
  bubbleText: {
    color: palette.text,
    lineHeight: 22,
  },
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: palette.text,
    backgroundColor: '#10182F',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  sendButton: {
    backgroundColor: palette.accent,
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 12,
  },
  sendLabel: {
    color: '#0B1020',
    fontWeight: '700',
    fontSize: 15,
  },
});
